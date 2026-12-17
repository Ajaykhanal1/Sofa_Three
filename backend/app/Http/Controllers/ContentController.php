<?php

namespace App\Http\Controllers;

use App\Services\CmsService;
use App\Services\StoreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Cache;

class ContentController extends Controller
{
    public function __construct(
        private StoreService $store,
        private CmsService $cms,
    ) {}

    public function storefront(): JsonResponse
    {
        $payload = Cache::store('file')->remember($this->store->storefrontCacheKey(), 300, function (): array {
            $store = $this->store->store();
            $content = $this->cms->published();

            return $this->payload($store, $content);
        });

        return response()->json($payload);
    }

    public function preview(): JsonResponse
    {
        $store = $this->store->store();
        $content = $this->cms->draft();

        return response()->json($this->payload($store, $content) + ['preview' => true]);
    }

    public function content(): JsonResponse
    {
        return response()->json($this->cms->documents());
    }

    public function saveDraft(Request $request, string $key): JsonResponse
    {
        $document = $this->cms->saveDraft($key, $request->json()->all());

        return response()->json($document);
    }

    public function publish(string $key): JsonResponse
    {
        $document = $this->cms->publish($key);
        Cache::store('file')->forget($this->store->storefrontCacheKey());

        return response()->json($document);
    }

    public function discard(string $key): JsonResponse
    {
        return response()->json($this->cms->discard($key));
    }

    /**
     * @param  array<string, mixed>  $store
     * @param  array<string, mixed>  $content
     * @return array<string, mixed>
     */
    private function payload(array $store, array $content): array
    {
        $products = array_values(array_filter(
            $store['products'] ?? [],
            fn (mixed $product): bool => ! is_array($product) || ($product['status'] ?? 'active') !== 'inactive',
        ));
        $ratings = $this->ratings($store['reviews'] ?? []);
        $sold = $this->soldCounts();

        $products = array_map(
            function (mixed $product) use ($ratings, $sold): mixed {
                if (! is_array($product)) {
                    return $product;
                }
                $id = (string) ($product['id'] ?? '');
                $merged = isset($ratings[$id])
                    ? array_merge($product, $ratings[$id])
                    : Arr::except($product, ['rating', 'reviews']);
                $merged['sold'] = $sold[$id] ?? 0;

                return $merged;
            },
            $products,
        );

        return [
            'settings' => $store['settings'] ?? [],
            'homepageSections' => $content['homepageSections'] ?? [],
            'navigation' => $content['navigation'] ?? [],
            'footer' => $content['footer'] ?? [],
            'theme' => $content['theme'] ?? [],
            'banners' => $this->active((array) ($content['banners'] ?? [])),
            'campaigns' => $this->active((array) ($content['campaigns'] ?? [])),
            'badges' => $content['badges'] ?? [],
            'pageContent' => $content['pageContent'] ?? [],
            'products' => $products,
            'categories' => array_values(array_filter(
                $store['categories'] ?? [],
                fn (array $category): bool => ($category['status'] ?? 'active') !== 'inactive',
            )),
            'collections' => array_values(array_filter(
                $store['collections'] ?? [],
                fn (array $collection): bool => ($collection['status'] ?? 'active') !== 'inactive',
            )),
            'pages' => array_values(array_filter(
                $store['pages'] ?? [],
                fn (array $page): bool => mb_strtolower((string) ($page['status'] ?? '')) === 'published',
            )),
            'flashSaleIds' => $store['flashSaleIds'] ?? [],
            'paymentMethods' => $this->paymentMethods($store['paymentQr'] ?? []),
        ];
    }

    /**
     * How many units of each product the store has actually sold.
     *
     * @return array<string, int>
     */
    private function soldCounts(): array
    {
        $counts = [];

        foreach ($this->store->orders() as $order) {
            if (! is_array($order)) {
                continue;
            }
            if (mb_strtolower((string) ($order['status'] ?? '')) === 'cancelled') {
                continue;
            }
            foreach ((array) ($order['lines'] ?? []) as $line) {
                if (! is_array($line)) {
                    continue;
                }
                $id = trim((string) ($line['id'] ?? ''));
                if ($id === '') {
                    continue;
                }
                $counts[$id] = ($counts[$id] ?? 0) + (int) ($line['qty'] ?? 0);
            }
        }

        return $counts;
    }

    /**
     * @param  array<int, mixed>  $reviews
     * @return array<string, array{rating: float, reviews: int}>
     */
    private function ratings(array $reviews): array
    {
        $totals = [];
        foreach ($reviews as $review) {
            if (! is_array($review) || ($review['status'] ?? 'approved') !== 'approved') {
                continue;
            }
            $productId = trim((string) ($review['productId'] ?? ''));
            $rating = (float) ($review['rating'] ?? 0);
            if ($productId === '' || $rating <= 0) {
                continue;
            }
            $totals[$productId]['sum'] = ($totals[$productId]['sum'] ?? 0) + $rating;
            $totals[$productId]['count'] = ($totals[$productId]['count'] ?? 0) + 1;
        }

        $ratings = [];
        foreach ($totals as $productId => $total) {
            $ratings[$productId] = [
                'rating' => round($total['sum'] / $total['count'], 1),
                'reviews' => $total['count'],
            ];
        }

        return $ratings;
    }

    /**
     * Public payment options; admin credentials never reach the storefront payload.
     *
     * @param  array<string, mixed>  $payment
     * @return array<int, array<string, mixed>>
     */
    private function paymentMethods(array $payment): array
    {
        $methods = [];

        if (($payment['codEnabled'] ?? true) !== false) {
            $methods[] = [
                'id' => 'cod',
                'label' => 'Cash on Delivery',
                'instructions' => 'Pay in cash when your furniture is delivered.',
            ];
        }

        $hasBank = (string) ($payment['bankQrImage'] ?? '') !== ''
            || trim((string) ($payment['bankAccountNumber'] ?? '')) !== ''
            || trim((string) ($payment['bankName'] ?? '')) !== '';
        if (($payment['bankEnabled'] ?? true) !== false && $hasBank) {
            $methods[] = [
                'id' => 'bank',
                'label' => trim((string) ($payment['bankName'] ?? '')) !== ''
                    ? 'Bank Transfer - '.(string) $payment['bankName']
                    : 'Bank Transfer',
                'instructions' => trim((string) ($payment['instructions'] ?? '')) !== ''
                    ? (string) $payment['instructions']
                    : 'Transfer the total to the account below and send the receipt on WhatsApp.',
                'qr' => (string) ($payment['bankQrImage'] ?? ''),
                'accountName' => (string) ($payment['bankAccountHolder'] ?? ''),
                'accountNumber' => (string) ($payment['bankAccountNumber'] ?? ''),
                'whatsappNumber' => (string) ($payment['whatsappNumber'] ?? ''),
            ];
        }

        return $methods;
    }

    /**
     * @param  array<int, mixed>  $items
     * @return array<int, mixed>
     */
    private function active(array $items): array
    {
        $now = now()->getTimestamp();

        // A single saved item may arrive unwrapped; treat it as a one item list.
        if (isset($items['id'])) {
            $items = [$items];
        }

        return array_values(array_filter($items, function (mixed $item) use ($now): bool {
            if (! is_array($item) || ($item['enabled'] ?? true) === false) {
                return false;
            }

            $startsAt = isset($item['startsAt']) ? strtotime((string) $item['startsAt']) : false;
            $endsAt = isset($item['endsAt']) ? strtotime((string) $item['endsAt']) : false;

            return (! $startsAt || $startsAt <= $now) && (! $endsAt || $endsAt >= $now);
        }));
    }
}
