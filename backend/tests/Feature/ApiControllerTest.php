<?php

namespace Tests\Feature;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class ApiControllerTest extends TestCase
{
    private string $storePath;

    private string $uploadsPath;

    /** A product that really is in the catalogue the test store reads. */
    private const PRODUCT_ID = 'modern-muda-corner-sofa-set';

    private const PRODUCT_PRICE = 35000;

    protected function setUp(): void
    {
        parent::setUp();
        $this->storePath = sys_get_temp_dir().'/sofaone-test-'.uniqid();
        mkdir($this->storePath);
        $this->uploadsPath = $this->storePath.'/uploads';
        config(['store.data_path' => $this->storePath]);
        config(['store.uploads_path' => $this->uploadsPath]);
        copy(base_path('data/catalog.json'), $this->storePath.'/catalog.json');
        file_put_contents($this->storePath.'/admin.json', json_encode(['promoCodes' => []]));
        file_put_contents($this->storePath.'/orders.json', '[]');
        Cache::clear();
    }

    protected function tearDown(): void
    {
        File::deleteDirectory($this->storePath);
        parent::tearDown();
    }

    /**
     * A basic feature test example.
     */
    public function test_example(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    private function adminToken(): string
    {
        $response = $this->postJson('/api/admin/login', [
            'email' => 'admin@gmail.com',
            'password' => 'admin@123',
        ])->assertOk();

        return (string) $response->json('token');
    }

    /** @return array<string, mixed> */
    private function customer(array $overrides = []): array
    {
        return array_merge([
            'name' => 'Test',
            'email' => 'test@example.com',
            'phone' => '12345678',
            'address' => 'Test address',
            'city' => 'Kathmandu',
        ], $overrides);
    }

    public function test_admin_promo_code_is_applied_to_an_order_and_usage_is_counted(): void
    {
        $created = $this->withToken($this->adminToken())
            ->postJson('/api/admin/promoCodes', [
                'code' => 'SAVE10',
                'type' => 'percent',
                'value' => 10,
                'active' => true,
                'usedCount' => 0,
            ])
            ->assertCreated();

        $this->postJson('/api/promo-codes/validate', ['code' => 'save10', 'subtotal' => self::PRODUCT_PRICE])
            ->assertOk()
            ->assertJsonPath('discount', 3500);

        $order = $this->postJson('/api/orders', [
            'promoCode' => 'save10',
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 1]],
            'customer' => $this->customer(),
        ])->assertCreated();

        $order->assertJsonPath('subtotal', self::PRODUCT_PRICE)
            ->assertJsonPath('discount', 3500)
            ->assertJsonPath('shipping', 0)
            ->assertJsonPath('total', self::PRODUCT_PRICE - 3500)
            ->assertJsonPath('promoCode', 'SAVE10');
        $this->withToken($this->adminToken())
            ->getJson('/api/admin/promoCodes/'.$created->json('id'))
            ->assertOk()
            ->assertJsonPath('usedCount', 1);
    }

    public function test_the_price_of_an_order_comes_from_the_catalogue_and_not_from_the_browser(): void
    {
        $order = $this->postJson('/api/orders', [
            // A tampered price and a tampered total must both be ignored.
            'lines' => [['id' => self::PRODUCT_ID, 'price' => 1, 'qty' => 1]],
            'total' => 1,
            'customer' => $this->customer(),
        ])->assertCreated();

        $order->assertJsonPath('lines.0.price', self::PRODUCT_PRICE)
            ->assertJsonPath('subtotal', self::PRODUCT_PRICE)
            ->assertJsonPath('total', self::PRODUCT_PRICE);
    }

    public function test_an_order_for_a_product_that_does_not_exist_is_rejected(): void
    {
        $this->postJson('/api/orders', [
            'lines' => [['id' => 'not-a-real-product', 'qty' => 1]],
            'customer' => $this->customer(),
        ])->assertStatus(422);
    }

    public function test_an_order_that_wants_more_than_the_stock_is_rejected(): void
    {
        $this->postJson('/api/orders', [
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 100000]],
            'customer' => $this->customer(),
        ])->assertStatus(422);

        $this->assertCount(0, $this->storeOrders());
    }

    public function test_the_same_checkout_attempt_never_creates_two_orders(): void
    {
        $body = [
            'idempotencyKey' => 'attempt-123',
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 1]],
            'customer' => $this->customer(),
        ];

        $first = $this->postJson('/api/orders', $body)->assertCreated();
        $second = $this->postJson('/api/orders', $body)->assertOk();

        $second->assertJsonPath('number', $first->json('number'));
        $this->assertCount(1, $this->storeOrders());
    }

    public function test_delivery_is_free_in_the_valley_and_charged_outside_it(): void
    {
        $inValley = $this->postJson('/api/orders', [
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 1]],
            'customer' => $this->customer(['city' => 'Kathmandu']),
        ])->assertCreated();
        $inValley->assertJsonPath('shipping', 0)->assertJsonPath('total', self::PRODUCT_PRICE);

        $outside = $this->postJson('/api/orders', [
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 1]],
            'customer' => $this->customer(['city' => 'Pokhara', 'email' => 'pokhara@example.com']),
        ])->assertCreated();
        $outside->assertJsonPath('shipping', 2500)
            ->assertJsonPath('total', self::PRODUCT_PRICE + 2500);

        // The quote the customer is shown is the amount that is charged.
        $this->getJson('/api/delivery/quote?city=Pokhara&subtotal='.self::PRODUCT_PRICE)
            ->assertOk()
            ->assertJsonPath('shipping', 2500)
            ->assertJsonPath('free', false);
        $this->getJson('/api/delivery/quote?city=Kathmandu&subtotal='.self::PRODUCT_PRICE)
            ->assertOk()
            ->assertJsonPath('shipping', 0)
            ->assertJsonPath('free', true);
    }

    public function test_placing_an_order_takes_the_stock_off_the_shelf(): void
    {
        $before = $this->productStock();

        $this->postJson('/api/orders', [
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 2]],
            'customer' => $this->customer(),
        ])->assertCreated();

        $this->assertSame($before - 2, $this->productStock());
    }

    public function test_cancelling_an_order_puts_the_stock_back(): void
    {
        $before = $this->productStock();

        $number = $this->postJson('/api/orders', [
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 2]],
            'customer' => $this->customer(),
        ])->assertCreated()->json('number');

        $this->patchJson('/api/orders/'.$number.'?email=test@example.com')
            ->assertOk()
            ->assertJsonPath('status', 'Cancelled');

        $this->assertSame($before, $this->productStock());
    }

    public function test_pages_are_published_with_unique_slugs_and_are_public(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)
            ->postJson('/api/admin/pages', [
                'title' => 'About Us',
                'slug' => 'about-us',
                'content' => 'Hello',
                'status' => 'Published',
            ])
            ->assertCreated()
            ->assertJsonPath('slug', 'about-us');

        $this->withToken($token)
            ->postJson('/api/admin/pages', [
                'title' => 'Another About Us',
                'slug' => 'about-us',
                'status' => 'Draft',
            ])
            ->assertStatus(422);

        $this->getJson('/api/pages/about-us')
            ->assertOk()
            ->assertJsonPath('title', 'About Us');

        $this->getJson('/api/pages/missing-page')->assertNotFound();
    }

    public function test_a_published_page_never_keeps_a_script(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)
            ->postJson('/api/admin/pages', [
                'title' => 'Shipping policy',
                'slug' => 'shipping-policy',
                'content' => '<p>Delivery in 5 days.</p><script>alert(1)</script><a href="javascript:alert(2)" onclick="alert(3)">x</a>',
                'status' => 'Published',
            ])
            ->assertCreated();

        $content = (string) $this->getJson('/api/pages/shipping-policy')->assertOk()->json('content');

        $this->assertStringNotContainsString('<script', $content);
        $this->assertStringNotContainsString('onclick', $content);
        $this->assertStringNotContainsString('javascript:', $content);
        $this->assertStringContainsString('Delivery in 5 days.', $content);
    }

    public function test_orders_are_only_visible_to_the_customer_that_placed_them(): void
    {
        $this->postJson('/api/orders', [
            'lines' => [['id' => self::PRODUCT_ID, 'qty' => 1]],
            'customer' => $this->customer(['email' => 'owner@example.com']),
        ])->assertCreated();

        $this->getJson('/api/orders')->assertStatus(405);
        $this->getJson('/api/orders/LS-PRIVATE')->assertNotFound();
        $this->getJson('/api/orders/LS-PRIVATE?email=someone@example.com')->assertNotFound();
    }

    public function test_the_contact_form_needs_a_valid_address(): void
    {
        $this->postJson('/api/contact', [
            'name' => 'Test',
            'email' => 'not-an-email',
            'message' => 'Hello',
        ])->assertStatus(422);

        $this->postJson('/api/contact', [
            'name' => 'Test',
            'email' => 'test@example.com',
            'message' => 'Hello',
        ])->assertCreated();
    }

    public function test_a_review_needs_a_known_product_and_a_real_rating(): void
    {
        $this->postJson('/api/reviews', [
            'productId' => 'not-a-real-product',
            'name' => 'Test',
            'rating' => 5,
            'comment' => 'Nice',
        ])->assertStatus(422);

        $this->postJson('/api/reviews', [
            'productId' => self::PRODUCT_ID,
            'name' => 'Test',
            'rating' => 9,
            'comment' => 'Nice',
        ])->assertStatus(422);

        $this->postJson('/api/reviews', [
            'productId' => self::PRODUCT_ID,
            'name' => 'Test',
            'rating' => 5,
            'comment' => 'Nice',
        ])->assertCreated()
            ->assertJsonPath('status', 'pending');
    }

    public function test_the_admin_password_reset_uses_a_one_time_code(): void
    {
        $this->postJson('/api/admin/forgot', ['email' => 'nobody@example.com'])
            ->assertStatus(422);

        $code = (string) $this->postJson('/api/admin/forgot', ['email' => 'admin@gmail.com'])
            ->assertOk()
            ->json('hint');

        $this->assertMatchesRegularExpression('/^\d{6}$/', $code);

        // The old fixed code must not work any more.
        $this->postJson('/api/admin/reset', ['code' => '123456', 'newPassword' => 'new-password-1'])
            ->assertStatus(422);

        $this->postJson('/api/admin/reset', ['code' => $code, 'newPassword' => 'new-password-1'])
            ->assertOk();

        // The same code cannot be used twice.
        $this->postJson('/api/admin/reset', ['code' => $code, 'newPassword' => 'another-password'])
            ->assertStatus(422);

        $this->postJson('/api/admin/login', [
            'email' => 'admin@gmail.com',
            'password' => 'new-password-1',
        ])->assertOk();
    }

    public function test_the_write_endpoints_are_rate_limited(): void
    {
        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->postJson('/api/contact', [
                'name' => 'Test',
                'email' => "customer{$attempt}@example.com",
                'message' => 'Hello',
            ])->assertCreated();
        }

        $this->postJson('/api/contact', [
            'name' => 'Test',
            'email' => 'one-too-many@example.com',
            'message' => 'Hello',
        ])->assertStatus(429);
    }

    public function test_admin_can_upload_an_image_and_receive_a_public_media_record(): void
    {
        $response = $this->withToken($this->adminToken())
            ->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->image('sofa.jpg')])
            ->assertCreated()
            ->assertJsonStructure(['id', 'name', 'url', 'createdAt']);

        $media = $response->json();
        $storedFilename = basename($media['url']);
        $this->assertFileExists($this->uploadsPath.'/'.$storedFilename);
        $this->assertSame('/uploads/'.$storedFilename, $media['url']);
        $this->assertSame('sofa.jpg', $media['name']);
        $this->assertSame($media['id'], json_decode((string) file_get_contents($this->storePath.'/admin.json'), true)['media'][0]['id']);
    }

    public function test_admin_media_upload_requires_authentication_and_an_image_file(): void
    {
        $this->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->image('sofa.jpg')])
            ->assertUnauthorized();

        $this->withToken($this->adminToken())
            ->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->create('notes.txt', 2, 'text/plain')])
            ->assertUnprocessable();
    }

    public function test_website_content_is_drafted_previewed_and_published(): void
    {
        $token = $this->adminToken();
        $navigation = [
            'logo' => 'Draft Logo',
            'announcements' => [['label' => 'Draft announcement', 'href' => '/shop']],
            'main' => [['label' => 'Shop', 'href' => '/shop']],
        ];

        $this->withToken($token)
            ->patchJson('/api/admin/content/navigation', $navigation)
            ->assertOk()
            ->assertJsonPath('draft.logo', 'Draft Logo')
            ->assertJsonPath('published.logo', 'Sofa Two');

        $this->withToken($token)
            ->getJson('/api/admin/content/preview')
            ->assertOk()
            ->assertJsonPath('preview', true)
            ->assertJsonPath('navigation.logo', 'Draft Logo');

        $this->withToken($token)
            ->postJson('/api/admin/content/navigation/publish')
            ->assertOk()
            ->assertJsonPath('published.logo', 'Draft Logo');

        $this->withToken($token)
            ->patchJson('/api/admin/content/campaigns', [
                ['id' => 'past', 'name' => 'Past campaign', 'endsAt' => '2000-01-01T00:00:00Z', 'enabled' => true],
                ['id' => 'live', 'name' => 'Live campaign', 'endsAt' => '2999-01-01T00:00:00Z', 'enabled' => true],
            ])
            ->assertOk();
        $this->withToken($token)
            ->postJson('/api/admin/content/campaigns/publish')
            ->assertOk();

        $this->withToken($token)
            ->patchJson('/api/admin/content/pageContent', [
                'about' => ['title' => 'Our workshop'],
            ])
            ->assertOk();
        $this->withToken($token)
            ->postJson('/api/admin/content/pageContent/publish')
            ->assertOk();

        $this->getJson('/api/storefront')
            ->assertOk()
            ->assertJsonPath('navigation.logo', 'Draft Logo')
            ->assertJsonCount(1, 'campaigns')
            ->assertJsonPath('campaigns.0.name', 'Live campaign')
            ->assertJsonPath('pageContent.about.title', 'Our workshop')
            ->assertJsonMissingPath('products.0.rating')
            ->assertJsonMissingPath('products.0.reviews')
            ->assertJsonStructure([
                'settings',
                'homepageSections',
                'navigation',
                'footer',
                'theme',
                'banners',
                'campaigns',
                'badges',
                'pageContent',
                'products',
                'categories',
                'collections',
                'pages',
                'paymentMethods',
            ]);
    }

    public function test_website_content_requires_an_admin_token(): void
    {
        $this->getJson('/api/admin/content')->assertUnauthorized();
        $this->patchJson('/api/admin/content/navigation', ['logo' => 'Nope'])->assertUnauthorized();
    }

    /** @return array<int, array<string, mixed>> */
    private function storeOrders(): array
    {
        return json_decode((string) file_get_contents($this->storePath.'/orders.json'), true) ?: [];
    }

    private function productStock(): int
    {
        $catalog = json_decode((string) file_get_contents($this->storePath.'/catalog.json'), true);
        foreach ($catalog['products'] as $product) {
            if ($product['id'] === self::PRODUCT_ID) {
                return (int) $product['stock'];
            }
        }

        return 0;
    }
}
