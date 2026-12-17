<?php

namespace App\Console\Commands;

use App\Models\StoreDocument;
use App\Services\CmsService;
use App\Services\StoreService;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Rebuilds the Sofa Two store documents from the imported Lux Sofa tables.
 */
class ImportLuxCatalog extends Command
{
    protected $signature = 'lux:import';

    protected $description = 'Convert the Lux Sofa catalog, content and order tables into the store documents';

    /** @var array<string, string> Order status translations. */
    private const ORDER_STATUSES = [
        'pending' => 'Placed',
        'processing' => 'Confirmed',
        'shipped' => 'Shipped',
        'delivered' => 'Delivered',
        'cancelled' => 'Cancelled',
    ];

    public function __construct(private StoreService $store)
    {
        parent::__construct();
    }

    public function handle(): int
    {
        $source = $this->source();
        $site = $this->block($source, 'export const site = ', "\n\nexport const shopCategories");

        if ($site === []) {
            $this->error('Could not read the site block from '.config('store.source_path'));

            return self::FAILURE;
        }

        $products = $this->products(
            $this->block($source, 'export const products: Product[] = ', "\n\nexport const featuredProducts"),
        );
        $categories = $this->categories($products);
        $collections = $this->collections(
            $this->block($source, 'export const collections: Collection[] = ', "\n\nexport const categories"),
            $products,
        );
        $orders = $this->orders();

        StoreDocument::updateOrCreate(['key' => 'catalog'], ['data' => [
            'site' => $site,
            'shopCategories' => $categories,
            'collections' => $collections,
            'products' => $products,
        ]]);
        StoreDocument::updateOrCreate(['key' => 'orders'], ['data' => $orders]);
        StoreDocument::updateOrCreate(['key' => 'admin'], ['data' => [
            'products' => $products,
            'categories' => $categories,
            'collections' => $collections,
            'orders' => $orders,
            'customers' => $this->customers($orders),
            'reviews' => $this->reviews(),
            'posts' => $this->posts(),
            'pages' => $this->pages(),
            'media' => $this->media(),
            'messages' => $this->messages(),
            'promoCodes' => $this->promoCodes(),
            'flashSaleIds' => $this->flashSaleIds(),
            'attributes' => $this->attributes(),
            'settings' => $site,
            'paymentQr' => $this->paymentQr(),
        ]]);

        // Fill the remaining keys (homepage sections, navigation, footer, theme) with the defaults.
        $document = $this->store->store();
        $document['homepageSections'] = $this->heroSections($document['homepageSections'] ?? [], $site);
        $this->store->saveStore($document);
        $this->store->syncStorefront($document);
        $this->seeds($document, $products, $categories, $collections, $orders);

        $this->info(sprintf(
            'Imported %d products, %d categories, %d collections, %d orders, %d reviews, %d posts and %d pages.',
            count($products),
            count($categories),
            count($collections),
            count($orders),
            count($this->reviews()),
            count($this->posts()),
            count($this->pages()),
        ));

        return self::SUCCESS;
    }

    /**
     * Keeps the JSON seeds in sync so store:import and cms:import cannot restore stale content.
     *
     * @param  array<string, mixed>  $document
     * @param  array<int, array<string, mixed>>  $products
     * @param  array<int, array<string, mixed>>  $categories
     * @param  array<int, array<string, mixed>>  $collections
     * @param  array<int, array<string, mixed>>  $orders
     */
    private function seeds(array $document, array $products, array $categories, array $collections, array $orders): void
    {
        $path = (string) config('store.data_path', base_path('data'));
        $catalog = StoreDocument::query()->where('key', 'catalog')->first()?->data ?? [];

        $this->write($path.'/catalog.json', [
            'site' => $catalog['site'] ?? [],
            'shopCategories' => $categories,
            'collections' => $collections,
            'products' => $products,
        ]);
        $this->write($path.'/admin.json', $document);
        $this->write($path.'/orders.json', $orders);

        $cms = [];
        foreach (CmsService::KEYS as $key) {
            $cms[$key] = [
                'draft' => $document[$key] ?? [],
                'published' => $document[$key] ?? [],
                'publishedAt' => null,
                'updatedAt' => null,
            ];
        }
        $this->write($path.'/cms.json', $cms);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function write(string $path, array $data): void
    {
        file_put_contents($path, json_encode(
            $data,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
        )."\n");
    }

    /**
     * @param  array<int, array<string, mixed>>  $static
     * @return array<int, array<string, mixed>>
     */
    private function products(array $static): array
    {
        $bySlug = [];
        foreach ($static as $product) {
            $bySlug[(string) ($product['id'] ?? '')] = $product;
        }

        $categories = DB::table('categories')->get()->keyBy('id');
        $gallery = DB::table('product_gallery')->orderBy('sort_order')->get()->groupBy('product_id');
        $ratings = DB::table('reviews')
            ->where('status', 'approved')
            ->select('product_id')
            ->selectRaw('COUNT(*) AS total, AVG(rating) AS average')
            ->groupBy('product_id')
            ->get()
            ->keyBy('product_id');
        $flash = DB::table('flash_sales')->pluck('product_id')->all();

        $products = [];
        foreach (DB::table('products')->where('status', 'active')->orderBy('id')->get() as $row) {
            $base = $bySlug[(string) $row->slug] ?? [];
            $category = (string) ($categories[$row->category_id]->name ?? 'Furniture');
            $price = (float) $row->price;
            $sale = $row->sale_price !== null ? (float) $row->sale_price : null;
            $compareAt = $sale !== null && $sale < $price ? $price : null;
            $badge = $base['badge'] ?? null;

            if ($badge === null && ($compareAt !== null || in_array((int) $row->id, $flash, true))) {
                $badge = ['label' => 'Hot Deal', 'tone' => 'sale'];
            }

            $product = [
                'id' => (string) $row->slug,
                'vendor' => (string) ($base['vendor'] ?? 'Sofa Two'),
                'title' => (string) $row->name,
                'category' => $category,
                'tags' => $base['tags'] ?? [$category],
                'image' => $this->image($row->image) ?: (string) ($base['image'] ?? ''),
                'gallery' => $this->gallery($gallery[$row->id] ?? collect()),
                'price' => $sale ?? $price,
                'compareAt' => $compareAt,
                'rating' => (int) round((float) ($ratings[$row->id]->average ?? 0)),
                'reviews' => (int) ($ratings[$row->id]->total ?? 0),
                'badge' => $badge,
                'colors' => $base['colors'] ?? [],
                'stock' => (int) $row->stock,
                'sku' => (string) $row->sku,
                'featured' => (bool) $row->featured,
                'description' => (string) ($row->description ?: ($base['description'] ?? '')),
                'details' => $this->details($row->long_description) ?: ($base['details'] ?? []),
            ];

            // The catalog types keep these optional, so they are left out when empty.
            if ($badge === null) {
                unset($product['badge']);
            }
            if ($compareAt === null) {
                unset($product['compareAt']);
            }

            $products[] = $product;
        }

        return $products;
    }

    /**
     * @param  array<int, array<string, mixed>>  $products
     * @return array<int, array<string, mixed>>
     */
    private function categories(array $products): array
    {
        $categories = [];
        foreach (DB::table('categories')->orderBy('position')->orderBy('id')->get() as $row) {
            $categories[] = [
                'name' => (string) $row->name,
                'slug' => (string) ($row->slug ?: Str::slug((string) $row->name)),
                'image' => $this->image($row->image),
                'count' => count(array_filter(
                    $products,
                    fn (array $product): bool => $product['category'] === (string) $row->name,
                )),
            ];
        }

        return $categories;
    }

    /**
     * @param  array<int, array<string, mixed>>  $static
     * @param  array<int, array<string, mixed>>  $products
     * @return array<int, array<string, mixed>>
     */
    private function collections(array $static, array $products): array
    {
        $collections = [];
        foreach ($static as $collection) {
            $filter = (string) ($collection['filter'] ?? '');
            $collections[] = array_merge($collection, [
                'image' => $this->image($collection['image'] ?? null) ?: (string) ($collection['image'] ?? ''),
                'count' => count(array_filter($products, function (array $product) use ($filter): bool {
                    return $filter === ''
                        || $product['category'] === $filter
                        || in_array($filter, $product['tags'], true)
                        || stripos((string) $product['title'], $filter) !== false;
                })),
            ]);
        }

        return $collections;
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function orders(): array
    {
        $items = DB::table('order_items')->orderBy('id')->get()->groupBy('order_id');
        $slugs = DB::table('products')->pluck('slug', 'id');

        $orders = [];
        foreach (DB::table('orders')->orderBy('id')->get() as $row) {
            $lines = [];
            foreach ($items[$row->id] ?? [] as $item) {
                $lines[] = [
                    'id' => $item->product_id !== null
                        ? (string) ($slugs[$item->product_id] ?? $item->product_id)
                        : (string) ($item->product_name ?? ''),
                    'title' => (string) ($item->product_name ?? ''),
                    'image' => $this->image($item->product_image),
                    'price' => (float) $item->price,
                    'qty' => (int) $item->quantity,
                ];
            }

            $orders[] = [
                'number' => (string) ($row->order_number ?: 'LS-'.strtoupper(uniqid())),
                'createdAt' => $this->iso($row->created_at),
                'status' => self::ORDER_STATUSES[(string) $row->status] ?? 'Placed',
                'lines' => $lines,
                'subtotal' => (float) ($row->subtotal ?? $row->total),
                'discount' => (float) ($row->discount ?? 0),
                'promoCode' => $row->promo_code ?: null,
                'total' => (float) $row->total,
                'customer' => [
                    'name' => (string) ($row->full_name ?: trim(((string) $row->first_name).' '.((string) $row->last_name))),
                    'email' => (string) ($row->email ?? ''),
                    'phone' => (string) ($row->phone ?? ''),
                    'address' => (string) ($row->address ?? ''),
                    'city' => (string) ($row->city ?? ''),
                    'payment' => (string) ($row->payment_method ?? ''),
                ],
            ];
        }

        return $orders;
    }

    /**
     * @param  array<int, array<string, mixed>>  $orders
     * @return array<int, array<string, mixed>>
     */
    private function customers(array $orders): array
    {
        $customers = [];
        foreach ($orders as $order) {
            $email = (string) ($order['customer']['email'] ?? '');
            if ($email === '' || isset($customers[$email])) {
                continue;
            }

            $customers[$email] = [
                'id' => 'customer-'.(count($customers) + 1),
                'name' => (string) ($order['customer']['name'] ?? ''),
                'email' => $email,
                'phone' => (string) ($order['customer']['phone'] ?? ''),
                'city' => (string) ($order['customer']['city'] ?? ''),
                'createdAt' => (string) ($order['createdAt'] ?? ''),
            ];
        }

        foreach (DB::table('users')->orderBy('id')->get() as $user) {
            if (isset($customers[$user->email])) {
                continue;
            }

            $customers[$user->email] = [
                'id' => 'customer-'.(count($customers) + 1),
                'name' => (string) ($user->name ?? ''),
                'email' => (string) $user->email,
                'phone' => (string) ($user->phone ?? ''),
                'city' => '',
                'createdAt' => $this->iso($user->created_at),
            ];
        }

        return array_values($customers);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function reviews(): array
    {
        $slugs = DB::table('products')->pluck('slug', 'id');

        $reviews = [];
        foreach (DB::table('reviews')->orderBy('id')->get() as $row) {
            $reviews[] = [
                'id' => 'r-'.$row->id,
                'productId' => $row->product_id !== null ? (string) ($slugs[$row->product_id] ?? '') : null,
                'name' => (string) ($row->author_name ?? ''),
                'email' => (string) ($row->author_email ?? ''),
                'rating' => (int) $row->rating,
                'comment' => (string) ($row->comment ?? ''),
                'status' => (string) $row->status,
                'verified' => (bool) $row->is_verified_purchase,
                'createdAt' => $this->iso($row->created_at),
            ];
        }

        return $reviews;
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function posts(): array
    {
        $posts = [];
        foreach (DB::table('posts')->orderBy('id')->get() as $row) {
            $posts[] = [
                'id' => 'posts-'.$row->id,
                'title' => (string) $row->title,
                'slug' => (string) $row->slug,
                'excerpt' => (string) ($row->excerpt ?? ''),
                'content' => (string) ($row->content ?? ''),
                'cover' => $this->image($row->featured_image),
                'featuredImage' => $this->image($row->featured_image),
                'category' => (string) ($row->category ?? ''),
                'author' => 'Sofa Two Team',
                'status' => ucfirst((string) $row->status),
                'publishedAt' => $this->iso($row->published_at),
                'seoTitle' => (string) ($row->seo_title ?? ''),
                'seoDescription' => (string) ($row->seo_description ?? ''),
                'createdAt' => $this->iso($row->created_at),
            ];
        }

        return $posts;
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function pages(): array
    {
        $pages = [];
        foreach (DB::table('pages')->orderBy('id')->get() as $row) {
            $pages[] = [
                'id' => 'pages-'.$row->id,
                'title' => (string) $row->title,
                'slug' => (string) $row->slug,
                'content' => (string) ($row->content ?? ''),
                'status' => ucfirst((string) $row->status),
                'seoTitle' => (string) ($row->seo_title ?? ''),
                'seoDescription' => (string) ($row->seo_description ?? ''),
                'createdAt' => $this->iso($row->created_at),
            ];
        }

        return $pages;
    }

    /**
     * Store owned media only; the imported library also holds third party assets.
     *
     * @return array<int, array<string, mixed>>
     */
    private function media(): array
    {
        $media = [];
        foreach (DB::table('media')->orderBy('id')->get() as $row) {
            $url = (string) ($row->url ?? '');
            if (! str_starts_with($url, 'http://localhost:8000/storage/')) {
                continue;
            }

            $media[] = [
                'id' => 'media-'.$row->id,
                'name' => (string) ($row->file_name ?: $row->name),
                'url' => $this->image($url),
                'createdAt' => $this->iso($row->created_at),
            ];
        }

        return $media;
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function messages(): array
    {
        $messages = [];
        foreach (DB::table('contact_messages')->orderBy('id')->get() as $row) {
            $messages[] = [
                'id' => 'message-'.$row->id,
                'name' => (string) ($row->name ?? ''),
                'email' => (string) ($row->email ?? ''),
                'phone' => (string) ($row->phone ?? ''),
                'subject' => (string) ($row->subject ?? 'General'),
                'message' => (string) ($row->message ?? ''),
                'status' => 'New',
                'read' => false,
                'createdAt' => $this->iso($row->created_at),
            ];
        }

        return $messages;
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function promoCodes(): array
    {
        $promos = [];
        foreach (DB::table('promo_codes')->orderBy('id')->get() as $row) {
            $promos[] = [
                'id' => 'promo-'.$row->id,
                'code' => (string) $row->code,
                'type' => (string) $row->type,
                'value' => (float) $row->value,
                'minAmount' => (float) ($row->min_order_amount ?? 0),
                'maxDiscount' => (float) ($row->max_discount ?? 0),
                'usageLimit' => (int) ($row->max_uses ?? 0),
                'usedCount' => (int) $row->used_count,
                'validFrom' => $this->iso($row->valid_from),
                'expiresAt' => $this->iso($row->valid_until),
                'active' => (bool) $row->is_active,
            ];
        }

        return $promos;
    }

    /**
     * @return array<int, string>
     */
    private function flashSaleIds(): array
    {
        $slugs = DB::table('products')->pluck('slug', 'id');

        return array_values(array_filter(array_map(
            fn (mixed $id): string => (string) ($slugs[$id] ?? ''),
            DB::table('flash_sales')->orderBy('sort_order')->pluck('product_id')->all(),
        )));
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function attributes(): array
    {
        $values = DB::table('attribute_values')->orderBy('id')->get()->groupBy('attribute_id');

        $attributes = [];
        foreach (DB::table('attributes')->orderBy('id')->get() as $row) {
            $attributes[] = [
                'id' => 'attribute-'.$row->id,
                'name' => (string) $row->name,
                'type' => (string) $row->type,
                'values' => ($values[$row->id] ?? collect())->map(
                    fn (object $value): array => [
                        'id' => 'value-'.$value->id,
                        'value' => (string) $value->value,
                        'color' => (string) ($value->color ?? ''),
                    ],
                )->values()->all(),
            ];
        }

        return $attributes;
    }

    /**
     * @return array<string, string>
     */
    private function paymentQr(): array
    {
        $global = DB::table('global_settings')->pluck('setting_value', 'setting_key');

        return [
            'bankName' => (string) ($global['bank_name'] ?? ''),
            'bankAccountHolder' => (string) ($global['bank_account_holder'] ?? ''),
            'bankAccountNumber' => (string) ($global['bank_account_number'] ?? ''),
            'whatsappNumber' => (string) ($global['whatsapp_number'] ?? ''),
            'bankQrImage' => $this->image($global['bank_qr_image'] ?? null),
        ];
    }

    /**
     * The storefront hero keeps its own copy so the homepage stays as designed.
     *
     * @param  array<int, array<string, mixed>>  $sections
     * @param  array<string, mixed>  $site
     * @return array<int, array<string, mixed>>
     */
    private function heroSections(array $sections, array $site): array
    {
        $hero = (array) ($site['hero'] ?? []);
        $slides = [[
            'image' => (string) ($hero['main'] ?? ''),
            'mobileImage' => '',
            'title' => 'Make room for living',
            'subtitle' => 'The art of comfort',
            'description' => 'Beautifully made furniture for the way you live today.',
            'buttonText' => 'Shop now',
            'buttonLink' => '/shop',
            'align' => 'left',
            'position' => 'center',
        ]];

        // The storefront hero keeps its own copy so the homepage stays as designed,
        // and the catalog promos keep the banner rotating.
        foreach (array_slice((array) ($site['promos'] ?? []), 0, 4) as $promo) {
            $off = (string) ($promo['off'] ?? '');
            $slides[] = [
                'image' => (string) ($promo['image'] ?? ''),
                'mobileImage' => '',
                'title' => (string) ($promo['title'] ?? ''),
                'subtitle' => str_contains($off, '%') ? $off.' off' : 'Limited time',
                'description' => (string) ($promo['detail'] ?? ''),
                'buttonText' => 'Shop now',
                'buttonLink' => '/shop',
                'align' => 'left',
                'position' => 'center',
            ];
        }

        foreach ($sections as $index => $section) {
            if (($section['type'] ?? '') !== 'hero') {
                continue;
            }

            $sections[$index]['config']['slides'] = $slides;
        }

        return $sections;
    }

    /**
     * @param  Collection<int, object>  $gallery
     * @return array<int, string>
     */
    private function gallery(Collection $gallery): array
    {
        return array_values(array_filter(array_map(
            fn (object $item): string => $this->image($item->image),
            $gallery->all(),
        )));
    }

    /**
     * @return array<int, string>
     */
    private function details(?string $html): array
    {
        if ($html === null || trim($html) === '') {
            return [];
        }

        preg_match_all('/<li[^>]*>(.*?)<\/li>/si', $html, $matches);
        $details = array_map(
            fn (string $item): string => trim(preg_replace(
                '/^[\s•\-–—*]+/u',
                '',
                html_entity_decode(strip_tags($item), ENT_QUOTES | ENT_HTML5, 'UTF-8'),
            ) ?? ''),
            $matches[1] ?? [],
        );

        return array_values(array_filter($details));
    }

    private function image(?string $url): string
    {
        $url = trim((string) $url);
        if ($url === '') {
            return '';
        }

        if (! str_starts_with($url, 'http://localhost:8000/storage/')) {
            return $url;
        }

        $relative = substr($url, strlen('http://localhost:8000'));
        $file = basename($relative);
        $public = base_path('../public');

        foreach (['/images/products/'.$file, '/images/categories/'.$file, '/images/home/'.$file, $relative] as $candidate) {
            if (is_file($public.'/'.ltrim($candidate, '/'))) {
                return $candidate;
            }
        }

        return $relative;
    }

    private function iso(mixed $value): string
    {
        $value = (string) $value;

        return $value === '' ? '' : Carbon::parse($value)->toIso8601String();
    }

    private function source(): string
    {
        $path = (string) config('store.source_path');

        return is_file($path) ? (string) file_get_contents($path) : '';
    }

    /**
     * @return array<string, mixed>
     */
    private function block(string $source, string $start, string $end): array
    {
        $from = strpos($source, $start);
        $to = $from === false ? false : strpos($source, $end, $from + strlen($start));

        if ($from === false || $to === false) {
            return [];
        }

        $decoded = json_decode(trim(substr($source, $from + strlen($start), $to - $from - strlen($start))), true);

        return is_array($decoded) ? $decoded : [];
    }
}
