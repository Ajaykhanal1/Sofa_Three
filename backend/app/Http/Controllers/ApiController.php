<?php

namespace App\Http\Controllers;

use App\Http\Middleware\EnsureAdminToken;
use App\Services\CustomerTokenService;
use App\Services\DeliveryService;
use App\Services\HtmlSanitizer;
use App\Services\StoreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ApiController extends Controller
{
    private const LIST_RESOURCES = [
        'products',
        'categories',
        'collections',
        'orders',
        'customers',
        'reviews',
        'admins',
        'posts',
        'pages',
        'media',
        'messages',
        'deals',
        'promoCodes',
        'attributes',
        'specifications',
    ];

    private const OBJECT_RESOURCES = ['settings', 'paymentQr'];

    private const ORDER_STATUSES = ['Placed', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

    private string $lastError = '';

    public function __construct(
        private StoreService $store,
        private CustomerTokenService $customerTokens,
        private DeliveryService $delivery,
    ) {}

    public function health(): JsonResponse
    {
        return $this->json(['ok' => true]);
    }

    public function products(Request $request): JsonResponse
    {
        $catalog = $this->store->catalog();
        $search = mb_strtolower($this->text($request->query('search')));
        $category = $this->text($request->query('category'));
        $collectionSlug = $this->text($request->query('collection'));
        $collection = $collectionSlug === ''
            ? null
            : collect($catalog['collections'] ?? [])->firstWhere('slug', $collectionSlug);

        $products = array_values(array_filter(
            $catalog['products'] ?? [],
            function (array $product) use ($search, $category, $collection): bool {
                if (($product['status'] ?? 'active') === 'inactive') {
                    return false;
                }
                $tags = array_map('strval', (array) ($product['tags'] ?? []));
                $title = $this->text($product['title'] ?? '');
                $vendor = $this->text($product['vendor'] ?? '');
                $productCategory = $this->text($product['category'] ?? '');

                $inCategory = $category === '' || $productCategory === $category;
                $inCollection = true;
                if (is_array($collection)) {
                    $filter = $this->text($collection['filter'] ?? '');
                    $inCollection = $productCategory === $filter
                        || in_array($filter, $tags, true)
                        || str_contains(mb_strtolower($title), mb_strtolower($filter));
                }
                $inQuery = $search === ''
                    || str_contains(mb_strtolower(implode(' ', [$title, $vendor, $productCategory, implode(' ', $tags)])), $search);

                return $inCategory && $inCollection && $inQuery;
            },
        ));

        return $this->json($products);
    }

    public function showProduct(string $slug): JsonResponse
    {
        $product = collect($this->store->catalog()['products'] ?? [])->firstWhere('id', $slug);

        if (! is_array($product) || ($product['status'] ?? 'active') === 'inactive') {
            return $this->error('Product not found', 404);
        }

        return $this->json($product);
    }

    public function categories(): JsonResponse
    {
        return $this->json(array_values(array_filter(
            $this->store->catalog()['shopCategories'] ?? [],
            fn (array $category): bool => ($category['status'] ?? 'active') !== 'inactive',
        )));
    }

    public function collections(): JsonResponse
    {
        return $this->json(array_values(array_filter(
            $this->store->catalog()['collections'] ?? [],
            fn (array $collection): bool => ($collection['status'] ?? 'active') !== 'inactive',
        )));
    }

    public function publicReviews(): JsonResponse
    {
        $reviews = array_values(array_filter(
            $this->store->store()['reviews'] ?? [],
            fn (array $review): bool => ($review['status'] ?? 'approved') === 'approved',
        ));

        return $this->json($reviews);
    }

    public function storeReview(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $productId = trim($this->text($body['productId'] ?? ''));
        $name = trim($this->text($body['name'] ?? ''));
        $email = mb_strtolower(trim($this->text($body['email'] ?? '')));
        $comment = trim($this->text($body['comment'] ?? ''));
        $rating = (int) ($body['rating'] ?? 0);

        if ($productId === '' || $name === '' || $comment === '') {
            return $this->error('Name, product and comment are required', 422);
        }
        if ($rating < 1 || $rating > 5) {
            return $this->error('Please choose a rating between 1 and 5', 422);
        }
        if ($email !== '' && ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->error('Please enter a valid email address', 422);
        }

        $known = false;
        foreach ($this->store->store()['products'] ?? [] as $product) {
            if (is_array($product) && ($product['id'] ?? '') === $productId) {
                $known = true;
                break;
            }
        }
        if (! $known) {
            return $this->error('That product is no longer available', 422);
        }

        $review = [
            'id' => 'r-'.bin2hex(random_bytes(8)),
            'productId' => $productId,
            'name' => $name,
            'email' => $email,
            'rating' => $rating,
            'comment' => $comment,
            'title' => trim($this->text($body['title'] ?? '')),
            'city' => trim($this->text($body['city'] ?? '')),
            'verified' => (bool) ($body['verified'] ?? false),
            'status' => 'pending',
            'createdAt' => $this->store->nowIso(),
        ];

        $store = $this->store->store();
        array_unshift($store['reviews'], $review);
        $this->store->saveStore($store);

        return $this->json($review, 201);
    }

    public function contact(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $name = trim($this->text($body['name'] ?? ''));
        $email = mb_strtolower(trim($this->text($body['email'] ?? '')));
        $message = trim($this->text($body['message'] ?? ''));
        if ($name === '' || $email === '' || $message === '') {
            return $this->error('Name, email and message are required', 422);
        }
        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->error('Please enter a valid email address', 422);
        }
        if (mb_strlen($message) > 5000) {
            return $this->error('Your message is too long', 422);
        }

        $item = [
            'id' => 'message-'.uniqid(),
            'name' => $name,
            'email' => $email,
            'phone' => trim($this->text($body['phone'] ?? '')),
            'subject' => trim($this->text($body['subject'] ?? 'General')) ?: 'General',
            'message' => $message,
            'status' => 'New',
            'read' => false,
            'createdAt' => $this->store->nowIso(),
        ];

        $store = $this->store->store();
        array_unshift($store['messages'], $item);
        $this->store->saveStore($store);

        return $this->json($item, 201);
    }

    /**
     * Place an order.
     *
     * The prices, the stock and the delivery charge are decided here, never by
     * the browser: a customer sends product ids and quantities and gets back
     * the amount that is actually charged.
     */
    public function createOrder(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $customer = is_array($body['customer'] ?? null) ? $body['customer'] : [];
        $lines = is_array($body['lines'] ?? null) ? $body['lines'] : [];

        $name = trim($this->text($customer['name'] ?? ''));
        $email = mb_strtolower(trim($this->text($customer['email'] ?? '')));
        $phone = trim($this->text($customer['phone'] ?? ''));
        $address = trim($this->text($customer['address'] ?? ''));
        $city = trim($this->text($customer['city'] ?? ''));

        if ($name === '' || $email === '' || $phone === '' || $address === '' || $city === '') {
            return $this->error('Name, email, phone, address and city are required', 422);
        }
        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->error('Please enter a valid email address', 422);
        }
        if ($lines === []) {
            return $this->error('Your cart is empty', 422);
        }

        // A retried checkout (double click, a flaky connection) must not create
        // a second order, so the browser sends a key with the attempt.
        $idempotencyKey = trim($this->text($body['idempotencyKey'] ?? ''));
        if ($idempotencyKey !== '') {
            $existing = collect($this->store->orders())->first(
                fn (array $order): bool => ($order['idempotencyKey'] ?? '') === $idempotencyKey,
            );
            if ($existing !== null) {
                return $this->json($existing);
            }
        }

        $store = $this->store->store();
        $catalogue = [];
        foreach ($store['products'] ?? [] as $product) {
            if (is_array($product) && ($product['id'] ?? '') !== '') {
                $catalogue[(string) $product['id']] = $product;
            }
        }

        $resolved = [];
        $subtotal = 0.0;
        foreach ($lines as $line) {
            if (! is_array($line)) {
                return $this->error('Invalid order', 422);
            }

            $id = trim($this->text($line['id'] ?? ''));
            $qty = (int) ($line['qty'] ?? 0);
            if ($id === '' || $qty < 1) {
                return $this->error('Invalid order', 422);
            }

            $product = $catalogue[$id] ?? null;
            if ($product === null || ($product['status'] ?? 'active') === 'inactive') {
                return $this->error('One of the items in your cart is no longer available', 422);
            }

            $stock = (int) ($product['stock'] ?? 0);
            if ($qty > $stock) {
                return $this->error(
                    $stock === 0
                        ? '“'.$this->text($product['title'] ?? $id).'” is out of stock'
                        : 'Only '.$stock.' left in stock for “'.$this->text($product['title'] ?? $id).'”',
                    422,
                );
            }

            // The price always comes from the catalogue.
            $price = round((float) ($product['price'] ?? 0), 2);
            $resolved[] = [
                'id' => $id,
                'title' => $this->text($product['title'] ?? ''),
                'image' => $this->text($product['image'] ?? ''),
                'sku' => $this->text($product['sku'] ?? ''),
                'price' => $price,
                'qty' => $qty,
            ];
            $subtotal += $price * $qty;
        }
        $subtotal = round($subtotal, 2);

        $promoCode = mb_strtoupper(trim($this->text($body['promoCode'] ?? '')));
        $discount = 0.0;
        if ($promoCode !== '') {
            $promo = $this->findValidPromo($store['promoCodes'] ?? [], $promoCode, $subtotal);
            if ($promo instanceof JsonResponse) {
                return $promo;
            }
            $discount = $this->calculatePromoDiscount($promo, $subtotal);
            foreach ($store['promoCodes'] as &$item) {
                if (($item['id'] ?? null) === ($promo['id'] ?? null)) {
                    $item['usedCount'] = (int) ($item['usedCount'] ?? 0) + 1;
                    break;
                }
            }
            unset($item);
        }

        $shipping = $this->deliveryCharge($city, $subtotal);
        $order = [
            'number' => 'LS-'.strtoupper(uniqid()),
            'createdAt' => $this->store->nowIso(),
            'status' => 'Placed',
            'lines' => $resolved,
            'subtotal' => $subtotal,
            'discount' => $discount,
            'promoCode' => $promoCode ?: null,
            'shipping' => $shipping,
            'total' => round(max(0, $subtotal - $discount) + $shipping, 2),
            'customer' => [
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'address' => $address,
                'city' => $city,
                'payment' => trim($this->text($customer['payment'] ?? 'Cash on Delivery')) ?: 'Cash on Delivery',
            ],
        ];
        if ($idempotencyKey !== '') {
            $order['idempotencyKey'] = $idempotencyKey;
        }

        $this->store->saveOrders([$order, ...$this->store->orders()]);

        // The stock on hand goes down with the order.
        foreach ($resolved as $line) {
            $index = $this->findIndex($store['products'] ?? [], $line['id']);
            if ($index === null) {
                continue;
            }
            $store['products'][$index]['stock'] = max(
                0,
                (int) ($store['products'][$index]['stock'] ?? 0) - $line['qty'],
            );
        }

        $customers = is_array($store['customers'] ?? null) ? $store['customers'] : [];
        $index = null;
        foreach ($customers as $i => $existing) {
            if (is_array($existing) && mb_strtolower($this->text($existing['email'] ?? '')) === $email) {
                $index = $i;
                break;
            }
        }
        $record = [
            'id' => $index !== null ? ($customers[$index]['id'] ?? 'customer-'.uniqid()) : 'customer-'.uniqid(),
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'city' => $city,
            'createdAt' => $index !== null ? ($customers[$index]['createdAt'] ?? $order['createdAt']) : $order['createdAt'],
            'updatedAt' => $this->store->nowIso(),
        ];
        if ($index !== null) {
            $customers[$index] = array_merge($customers[$index], $record);
        } else {
            array_unshift($customers, $record);
        }
        $store['customers'] = array_values($customers);
        $this->store->saveStore($store);

        // Keep the catalogue and the storefront seed in step with the new stock.
        try {
            $this->store->syncStorefront($store);
        } catch (\Throwable $exception) {
            report($exception);
        }

        return $this->json($order, 201);
    }

    /**
     * The delivery charge for an order, straight from the store policy.
     */
    private function deliveryCharge(string $city, float $subtotal): float
    {
        return $this->delivery->charge($city, $subtotal);
    }

    /**
     * The delivery quote for a cart, so the customer is shown the amount that
     * will actually be charged.
     */
    public function deliveryQuote(Request $request): JsonResponse
    {
        $city = trim($this->text($request->query('city')));
        $subtotal = is_numeric($request->query('subtotal')) ? (float) $request->query('subtotal') : 0.0;
        $policy = $this->delivery->policy();

        return $this->json([
            'city' => $city,
            'shipping' => $this->delivery->charge($city, $subtotal),
            'free' => $this->delivery->charge($city, $subtotal) === 0.0,
            'policy' => $policy,
        ]);
    }

    public function showOrder(Request $request, string $number): JsonResponse
    {
        $order = $this->customerOrder($request, $number);

        return $order === null ? $this->error('Order not found', 404) : $this->json($order);
    }

    public function cancelOrder(Request $request, string $number): JsonResponse
    {
        if ($this->customerOrder($request, $number) === null) {
            return $this->error('Order not found', 404);
        }

        $orders = $this->store->orders();
        $index = $this->findIndex($orders, $number);
        if ($index === null) {
            return $this->error('Order not found', 404);
        }
        if (($orders[$index]['status'] ?? '') !== 'Placed') {
            return $this->error('Only an order that is still placed can be cancelled', 400);
        }

        $orders[$index]['status'] = 'Cancelled';
        $this->store->saveOrders($orders);

        // The stock the order was holding goes back on the shelf.
        $store = $this->store->store();
        foreach ((array) ($orders[$index]['lines'] ?? []) as $line) {
            if (! is_array($line)) {
                continue;
            }
            $productIndex = $this->findIndex($store['products'] ?? [], $this->text($line['id'] ?? ''));
            if ($productIndex === null) {
                continue;
            }
            $store['products'][$productIndex]['stock'] = (int) ($store['products'][$productIndex]['stock'] ?? 0)
                + (int) ($line['qty'] ?? 0);
        }
        $this->store->saveStore($store);

        try {
            $this->store->syncStorefront($store);
        } catch (\Throwable $exception) {
            report($exception);
        }

        return $this->json($orders[$index]);
    }

    /**
     * Orders are only visible to the customer that placed them: a signed in
     * customer is recognised by their token, a guest by the email address the
     * order was placed with.
     *
     * @return array<string, mixed>|null
     */
    private function customerOrder(Request $request, string $number): ?array
    {
        $email = mb_strtolower(trim($this->text($request->query('email'))));

        $header = (string) $request->header('Authorization');
        if (str_starts_with($header, 'Bearer ')) {
            $customer = $this->customerTokens->find(trim(substr($header, 7)));
            if ($customer !== null) {
                $email = mb_strtolower((string) $customer->email);
            }
        }

        if ($email === '') {
            return null;
        }

        $order = collect($this->store->orders())->first(
            fn (array $item): bool => ($item['number'] ?? '') === $number,
        );
        if ($order === null) {
            return null;
        }

        return mb_strtolower($this->text($order['customer']['email'] ?? '')) === $email ? $order : null;
    }

    public function validatePromo(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $code = mb_strtoupper(trim($this->text($body['code'] ?? '')));
        $amount = is_numeric($body['subtotal'] ?? null) ? (float) $body['subtotal'] : 0.0;
        $promo = $this->findValidPromo($this->store->store()['promoCodes'] ?? [], $code, $amount);
        if ($promo instanceof JsonResponse) {
            return $promo;
        }
        $value = is_numeric($promo['value'] ?? null) ? (float) $promo['value'] : 0.0;

        return $this->json([
            'code' => $promo['code'],
            'type' => $promo['type'] ?? null,
            'value' => $value,
            'discount' => $this->calculatePromoDiscount($promo, $amount),
            'min_order_amount' => $promo['minAmount'] ?? 0,
        ]);
    }

    /** @param array<int, array<string, mixed>> $promos
     * @return array<string, mixed>|JsonResponse
     */
    private function findValidPromo(array $promos, string $code, float $amount): array|JsonResponse
    {
        $promo = collect($promos)->first(fn (array $item): bool => mb_strtoupper(trim($this->text($item['code'] ?? ''))) === $code
            && ($item['active'] ?? false) === true);
        if ($promo === null) {
            return $this->error('Invalid promo code', 422);
        }

        $minAmount = (float) ($promo['minAmount'] ?? 0);
        if ($amount < $minAmount) {
            return $this->error('Minimum order is '.$minAmount, 422);
        }

        foreach (['validFrom' => 'Promo code is not active yet', 'expiresAt' => 'Promo code expired'] as $field => $message) {
            $date = $this->text($promo[$field] ?? '');
            $timestamp = $date === '' ? false : strtotime($date);
            if ($timestamp !== false && (($field === 'validFrom' && $timestamp > time()) || ($field === 'expiresAt' && $timestamp < time()))) {
                return $this->error($message, 422);
            }
        }

        $usageLimit = (int) ($promo['usageLimit'] ?? 0);
        if ($usageLimit > 0 && (int) ($promo['usedCount'] ?? 0) >= $usageLimit) {
            return $this->error('Promo code fully used', 422);
        }

        if (! in_array($promo['type'] ?? null, ['percent', 'fixed'], true) || ! is_numeric($promo['value'] ?? null) || (float) $promo['value'] <= 0) {
            return $this->error('Promo code is not configured correctly', 422);
        }

        return $promo;
    }

    /** @param array<string, mixed> $promo */
    private function calculatePromoDiscount(array $promo, float $amount): float
    {
        $value = (float) $promo['value'];
        $discount = ($promo['type'] ?? null) === 'percent' ? $amount * min(100, $value) / 100 : min($value, $amount);
        $maxDiscount = is_numeric($promo['maxDiscount'] ?? null) ? (float) $promo['maxDiscount'] : 0.0;

        return round(max(0, $maxDiscount > 0 ? min($discount, $maxDiscount) : $discount), 2);
    }

    public function adminLogin(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $email = mb_strtolower(trim($this->text($body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');
        $admin = collect($this->store->store()['admins'] ?? [])
            ->first(fn (array $item): bool => mb_strtolower(trim($this->text($item['email'] ?? ''))) === $email);

        if ($admin === null || ! hash_equals((string) ($admin['password'] ?? ''), $password)) {
            return $this->error('Invalid email or password', 401);
        }

        $token = EnsureAdminToken::tokenFor($admin);
        unset($admin['password']);

        return $this->json([
            'token' => $token,
            'admin' => $admin,
        ]);
    }

    public function adminMe(Request $request): JsonResponse
    {
        return $this->json($request->attributes->get('admin') ?? []);
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $name = trim($this->text($body['name'] ?? ''));
        $email = mb_strtolower(trim($this->text($body['email'] ?? '')));
        if ($name === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->error('Name and a valid email are required', 422);
        }

        $admin = $request->attributes->get('admin') ?? [];
        $store = $this->store->store();
        $index = $this->findIndex($store['admins'] ?? [], (string) ($admin['id'] ?? ''));
        if ($index === null) {
            return $this->error('Admin not found', 404);
        }

        $store['admins'][$index]['name'] = $name;
        $store['admins'][$index]['email'] = $email;
        $this->store->saveStore($store);

        $updated = $store['admins'][$index];
        unset($updated['password']);

        return $this->json($updated);
    }

    public function changeAdminPassword(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $store = $this->store->store();
        $admin = $request->attributes->get('admin') ?? [];
        $index = $this->findIndex($store['admins'] ?? [], (string) ($admin['id'] ?? ''));
        $current = $index === null ? null : ($store['admins'][$index]['password'] ?? null);
        $newPassword = $this->text($body['newPassword'] ?? '');

        if ($index === null || $current !== ($body['currentPassword'] ?? null) || mb_strlen($newPassword) < 8) {
            return $this->error('Current password is wrong or new password is too short', 400);
        }

        $store['admins'][$index]['password'] = $newPassword;
        $this->store->saveStore($store);

        return $this->json(['ok' => true]);
    }

    /**
     * Start an admin password reset.
     *
     * shortcut: the code is handed back in the response because the admin panel
     * shows it on screen. Send it by mail instead and drop the "hint" before
     * going live.
     */
    public function forgotAdminPassword(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $email = mb_strtolower(trim($this->text($body['email'] ?? '')));
        $admin = collect($this->store->store()['admins'] ?? [])
            ->first(fn (array $item): bool => mb_strtolower(trim($this->text($item['email'] ?? ''))) === $email);

        if ($admin === null) {
            return $this->error('No admin account uses that email address', 422);
        }

        $code = (string) random_int(100000, 999999);
        Cache::put($this->resetCodeKey($code), [
            'adminId' => (string) ($admin['id'] ?? ''),
            'expiresAt' => now()->addMinutes(15)->timestamp,
        ], now()->addMinutes(15));

        return $this->json(['ok' => true, 'hint' => $code]);
    }

    public function resetAdminPassword(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $code = trim($this->text($body['code'] ?? ''));
        $newPassword = $this->text($body['newPassword'] ?? '');

        if (! preg_match('/^\d{6}$/', $code)) {
            return $this->error('Invalid code or password too short', 422);
        }
        if (mb_strlen($newPassword) < 8) {
            return $this->error('Invalid code or password too short', 422);
        }

        $pending = Cache::get($this->resetCodeKey($code));
        if (! is_array($pending) || (int) ($pending['expiresAt'] ?? 0) < time()) {
            return $this->error('That reset code has expired. Please request a new one.', 422);
        }
        Cache::forget($this->resetCodeKey($code));

        $store = $this->store->store();
        $index = $this->findIndex($store['admins'] ?? [], (string) ($pending['adminId'] ?? ''));
        if ($index === null) {
            return $this->error('That admin account no longer exists', 422);
        }

        $store['admins'][$index]['password'] = $newPassword;
        $this->store->saveStore($store);

        // The admin token is derived from the password, so every session that
        // was signed in with the old password stops working here.
        return $this->json(['ok' => true]);
    }

    private function resetCodeKey(string $code): string
    {
        return 'admin-password-reset.'.$code;
    }

    public function dashboardStats(Request $request): JsonResponse
    {
        $store = $this->store->store();
        $period = $this->text($request->query('period')) ?: 'all_time';
        [$from, $to] = $this->periodBounds($period);
        $orders = array_values(array_filter(
            $this->store->orders(),
            function (array $order) use ($from, $to): bool {
                $timestamp = strtotime($this->text($order['createdAt'] ?? ''));
                if ($timestamp === false) {
                    $timestamp = 0;
                }

                return $timestamp >= $from && $timestamp <= $to;
            },
        ));

        $revenue = 0.0;
        $statusBreakdown = [];
        $bestSelling = [];
        $topCustomers = [];
        foreach ($orders as $order) {
            if (($order['status'] ?? null) !== 'Cancelled') {
                $revenue += (float) ($order['total'] ?? 0);
            }
            $status = $this->text($order['status'] ?? 'unknown');
            $statusBreakdown[$status] = ($statusBreakdown[$status] ?? 0) + 1;

            foreach ((array) ($order['lines'] ?? []) as $line) {
                if (! is_array($line)) {
                    continue;
                }
                $id = $this->text($line['id'] ?? 'unknown');
                $bestSelling[$id] ??= [
                    'title' => $line['title'] ?? '',
                    'image' => $line['image'] ?? '',
                    'qty' => 0,
                    'revenue' => 0,
                ];
                $bestSelling[$id]['qty'] += (float) ($line['qty'] ?? 0);
                $bestSelling[$id]['revenue'] += (float) ($line['price'] ?? 0) * (float) ($line['qty'] ?? 0);
            }

            $email = $this->text($order['customer']['email'] ?? '') ?: 'unknown';
            $topCustomers[$email] ??= [
                'name' => $order['customer']['name'] ?? $email,
                'email' => $email,
                'orders' => 0,
                'spent' => 0,
            ];
            $topCustomers[$email]['orders'] += 1;
            $topCustomers[$email]['spent'] += (float) ($order['total'] ?? 0);
        }

        $bestSelling = collect($bestSelling)->sortByDesc('qty')->take(10)->values()->all();
        $topCustomers = collect($topCustomers)->sortByDesc('spent')->take(10)->values()->all();

        $dailyStats = [];
        for ($index = 0; $index < 7; $index++) {
            $date = gmdate('Y-m-d', time() - (6 - $index) * 86400);
            $matches = array_values(array_filter(
                $orders,
                fn (array $order): bool => str_starts_with($this->text($order['createdAt'] ?? ''), $date),
            ));
            $dailyStats[] = [
                'date' => $date,
                'orders' => count($matches),
                'revenue' => array_sum(array_map(fn (array $order): float => (float) ($order['total'] ?? 0), $matches)),
            ];
        }

        $customerEmails = array_unique(array_filter(array_map(
            fn (array $order): string => $this->text($order['customer']['email'] ?? ''),
            $orders,
        )));
        $globalEmails = array_unique(array_filter(array_map(
            fn (array $order): string => $this->text($order['customer']['email'] ?? ''),
            $this->store->orders(),
        )));

        $outOfStock = array_values(array_filter(
            $store['products'] ?? [],
            fn (array $product): bool => ($product['stock'] ?? null) === 0,
        ));
        $lowStock = array_values(array_filter(
            $store['products'] ?? [],
            fn (array $product): bool => ($product['stock'] ?? 0) > 0 && ($product['stock'] ?? 0) < 10,
        ));

        return $this->json([
            'period' => $period,
            'total_orders' => count($orders),
            'total_revenue' => $revenue,
            'total_products' => count($store['products'] ?? []),
            'total_customers' => count($customerEmails),
            'total_customers_global' => count($globalEmails),
            'low_stock_products' => count($lowStock),
            'out_of_stock_products' => count($outOfStock),
            'best_selling' => $bestSelling,
            'out_of_stock' => $outOfStock,
            'top_customers' => $topCustomers,
            'status_breakdown' => $statusBreakdown,
            'daily_stats' => $dailyStats,
            'periods' => [
                'today',
                'yesterday',
                'last_7_days',
                'last_30_days',
                'last_3_months',
                'last_6_months',
                'this_year',
                'last_year',
                'all_time',
            ],
        ]);
    }

    public function adminReviews(Request $request): JsonResponse
    {
        $status = $this->text($request->query('status'));
        $reviews = array_values(array_filter(
            $this->store->store()['reviews'] ?? [],
            function (array $review) use ($status): bool {
                if ($status === '' || $status === 'all') {
                    return true;
                }

                return ($review['status'] ?? 'approved') === $status;
            },
        ));

        return $this->json($reviews);
    }

    public function reviewCounts(): JsonResponse
    {
        $reviews = $this->store->store()['reviews'] ?? [];

        return $this->json([
            'total' => count($reviews),
            'approved' => count(array_filter($reviews, fn (array $review): bool => ($review['status'] ?? 'approved') === 'approved')),
            'rejected' => count(array_filter($reviews, fn (array $review): bool => ($review['status'] ?? null) === 'rejected')),
            'pending' => count(array_filter($reviews, fn (array $review): bool => ($review['status'] ?? null) === 'pending')),
        ]);
    }

    public function reviewAction(string $id, string $action): JsonResponse
    {
        if (! in_array($action, ['approve', 'reject'], true)) {
            return $this->error('Not found', 404);
        }

        $store = $this->store->store();
        $index = $this->findIndex($store['reviews'] ?? [], $id);
        if ($index === null) {
            return $this->error('Review not found', 404);
        }

        $store['reviews'][$index]['status'] = $action === 'approve' ? 'approved' : 'rejected';
        $this->store->saveStore($store);

        return $this->json($store['reviews'][$index]);
    }

    public function bulkDestroyProducts(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $ids = is_array($body['ids'] ?? null) ? $body['ids'] : [];
        $store = $this->store->store();
        $before = count($store['products'] ?? []);
        $store['products'] = array_values(array_filter(
            $store['products'] ?? [],
            fn (array $product): bool => ! in_array($product['id'] ?? null, $ids, true),
        ));
        $this->store->syncStorefront($store);
        $this->store->saveStore($store);

        return $this->json(['deleted' => $before - count($store['products'])]);
    }

    public function duplicateProduct(string $id): JsonResponse
    {
        $store = $this->store->store();
        $index = $this->findIndex($store['products'] ?? [], $id);
        if ($index === null) {
            return $this->error('Product not found', 404);
        }

        $source = $store['products'][$index];
        $suffix = substr(uniqid(), -4);
        $copy = array_merge($source, [
            'id' => 'product-'.uniqid(),
            'title' => $this->text($source['title'] ?? '').' (Copy)',
            'sku' => $this->text($source['sku'] ?? '').'-COPY-'.$suffix,
            'featured' => false,
        ]);
        array_unshift($store['products'], $copy);
        $this->store->syncStorefront($store);
        $this->store->saveStore($store);

        return $this->json(['id' => $copy['id'], 'sku' => $copy['sku']], 201);
    }

    public function reorderCategories(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $store = $this->store->store();
        $items = is_array($body['items'] ?? null) ? $body['items'] : [];

        foreach (array_values($items) as $index => $entry) {
            if (! is_array($entry)) {
                continue;
            }
            foreach ($store['categories'] ?? [] as &$category) {
                if (($category['id'] ?? null) === ($entry['id'] ?? null)
                    || ($category['slug'] ?? null) === ($entry['id'] ?? null)) {
                    $category['position'] = $index + 1;
                }
            }
            unset($category);
        }

        $this->store->saveStore($store);

        return $this->json($store['categories'] ?? []);
    }

    public function flashSale(Request $request): JsonResponse
    {
        $store = $this->store->store();
        if ($request->isMethod('POST')) {
            $body = $this->body($request);
            $store['flashSaleIds'] = is_array($body['product_ids'] ?? null) ? $body['product_ids'] : [];
            $this->store->saveStore($store);

            return $this->json(['selected_ids' => $store['flashSaleIds']]);
        }

        $selectedIds = $store['flashSaleIds'] ?? [];
        $products = array_map(
            fn (array $product): array => array_merge($product, ['selected' => in_array($product['id'] ?? null, $selectedIds, true)]),
            $store['products'] ?? [],
        );

        return $this->json([
            'products' => $products,
            'selected_ids' => $selectedIds,
        ]);
    }

    public function publicFlashSale(): JsonResponse
    {
        return $this->json(['selected_ids' => $this->store->store()['flashSaleIds'] ?? []]);
    }

    public function publicBlogPosts(Request $request): JsonResponse
    {
        $posts = array_values(array_filter(
            $this->store->store()['posts'] ?? [],
            fn (array $post): bool => mb_strtolower($this->text($post['status'] ?? '')) === 'published',
        ));
        usort($posts, fn (array $a, array $b): int => strtotime($b['publishedAt'] ?? $b['createdAt'] ?? '') <=> strtotime($a['publishedAt'] ?? $a['createdAt'] ?? ''));

        return $this->json($this->cleanPosts($posts));
    }

    public function publicBlogPost(Request $request, string $slug): JsonResponse
    {
        $post = collect($this->store->store()['posts'] ?? [])
            ->first(fn (array $item): bool => ($item['slug'] ?? '') === $slug);

        if ($post === null) {
            return $this->error('Blog post not found', 404);
        }

        $published = mb_strtolower($this->text($post['status'] ?? '')) === 'published';
        if (! $published && ! $this->isAdminPreview($request)) {
            return $this->error('Blog post not found', 404);
        }

        return $this->json($this->cleanPosts([$post])[0]);
    }

    /**
     * Remove anything from a post that could run in a visitor's browser.
     *
     * @param  array<int, array<string, mixed>>  $posts
     * @return array<int, array<string, mixed>>
     */
    private function cleanPosts(array $posts): array
    {
        return array_map(function (array $post): array {
            if (isset($post['content'])) {
                $post['content'] = HtmlSanitizer::clean($this->text($post['content']));
            }
            if (isset($post['excerpt'])) {
                $post['excerpt'] = HtmlSanitizer::clean($this->text($post['excerpt']));
            }

            return $post;
        }, $posts);
    }

    /** Draft content is only visible to a signed in admin previewing it. */
    private function isAdminPreview(Request $request): bool
    {
        $header = (string) $request->header('Authorization');
        $token = str_starts_with($header, 'Bearer ')
            ? trim(substr($header, 7))
            : trim($this->text($request->query('token')));
        if ($token === '') {
            return false;
        }

        foreach ($this->store->store()['admins'] ?? [] as $admin) {
            if (is_array($admin) && hash_equals(EnsureAdminToken::tokenFor($admin), $token)) {
                return true;
            }
        }

        return false;
    }

    public function publicPages(): JsonResponse
    {
        $pages = array_values(array_filter(
            $this->store->store()['pages'] ?? [],
            fn (array $page): bool => mb_strtolower($this->text($page['status'] ?? '')) === 'published',
        ));

        return $this->json($this->cleanPages($pages));
    }

    public function publicPage(string $slug): JsonResponse
    {
        $page = collect($this->store->store()['pages'] ?? [])
            ->first(fn (array $item): bool => ($item['slug'] ?? '') === $slug
                && mb_strtolower($this->text($item['status'] ?? '')) === 'published');

        if ($page === null) {
            return $this->error('Page not found', 404);
        }

        return $this->json($this->cleanPages([$page])[0]);
    }

    /**
     * Remove anything from a page that could run in a visitor's browser.
     *
     * @param  array<int, array<string, mixed>>  $pages
     * @return array<int, array<string, mixed>>
     */
    private function cleanPages(array $pages): array
    {
        return array_map(function (array $page): array {
            if (isset($page['content'])) {
                $page['content'] = HtmlSanitizer::clean($this->text($page['content']));
            }
            if (isset($page['excerpt'])) {
                $page['excerpt'] = HtmlSanitizer::clean($this->text($page['excerpt']));
            }

            return $page;
        }, $pages);
    }

    public function syncCatalog(): JsonResponse
    {
        $store = $this->store->store();
        $this->store->syncStorefront($store);

        return $this->json(['ok' => true, 'products' => count($store['products'] ?? [])]);
    }

    public function uploadMedia(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'file' => 'required|file|max:10240|mimes:avif,gif,jpeg,jpg,png,svg,webp,mp4,pdf,doc,docx',
        ]);
        $uploaded = $validated['file'];
        if (! $uploaded->isValid()) {
            return $this->error('Upload failed before the file was saved. Try again.', 400);
        }
        $original = basename($uploaded->getClientOriginalName() ?: 'upload');
        $ext = strtolower((string) $uploaded->getClientOriginalExtension());
        if ($ext === '') {
            $ext = strtolower((string) $uploaded->guessExtension());
        }
        $base = pathinfo($original, PATHINFO_FILENAME);
        $safeBase = preg_replace('/[^a-zA-Z0-9._-]/', '_', $base) ?: 'upload';
        $safeExt = preg_replace('/[^a-zA-Z0-9]/', '', $ext ?: 'bin') ?: 'bin';
        $file = bin2hex(random_bytes(12)).'-'.$safeBase.'.'.$safeExt;
        $path = $this->store->uploadsPath();
        $full = $path.'/'.$file;

        try {
            if (! is_dir($path) && ! mkdir($path, 0775, true) && ! is_dir($path)) {
                throw new \RuntimeException('Unable to create media upload directory.');
            }
            if (! is_writable($path)) {
                throw new \RuntimeException('Media upload directory is not writable.');
            }
            $uploaded->move($path, $file);
            clearstatcache(true, $full);
            if (! is_file($full) || filesize($full) < 1) {
                throw new \RuntimeException('Uploaded file was not stored correctly.');
            }

            $item = [
                'id' => 'media-'.bin2hex(random_bytes(8)),
                'name' => $safeBase.'.'.$safeExt,
                'url' => '/uploads/'.$file,
                'createdAt' => $this->store->nowIso(),
            ];
            $store = $this->store->store();
            array_unshift($store['media'], $item);
            $this->store->saveStore($store);
            $saved = collect($this->store->store()['media'] ?? [])->firstWhere('id', $item['id']);
            if (! is_array($saved) || ($saved['url'] ?? '') !== $item['url']) {
                throw new \RuntimeException('Media record could not be persisted.');
            }

            return $this->json($item, 201);
        } catch (\Throwable $exception) {
            if (is_file($full)) {
                @unlink($full);
            }
            report($exception);

            return $this->error('Media upload could not be saved. Check upload storage and try again.', 500);
        }
    }

    public function adminMedia(): JsonResponse
    {
        $items = array_values(array_filter(
            $this->store->store()['media'] ?? [],
            fn ($item): bool => is_array($item)
                && is_string($item['url'] ?? null)
                && ($item['url'] ?? '') !== ''
                && is_string($item['id'] ?? null)
                && ($item['id'] ?? '') !== '',
        ));
        $knownUrls = array_column($items, 'url');

        return $this->json([...$items, ...array_values(array_filter(
            $this->store->projectImages(),
            fn (array $media): bool => ! in_array($media['url'], $knownUrls, true),
        ))]);
    }

    public function saveObject(Request $request, string $resource): JsonResponse
    {
        if (! in_array($resource, self::OBJECT_RESOURCES, true)) {
            return $this->error('Not found', 404);
        }

        $store = $this->store->store();
        $store[$resource] = array_merge((array) ($store[$resource] ?? []), $this->body($request));
        $this->store->saveStore($store);
        if ($resource === 'settings') {
            $this->store->syncSettings($store);
        }

        return $this->json($store[$resource]);
    }

    public function adminResource(Request $request, string $resource, ?string $key = null): JsonResponse
    {
        $isObject = in_array($resource, self::OBJECT_RESOURCES, true);
        if (! $isObject && ! in_array($resource, self::LIST_RESOURCES, true)) {
            return $this->error('Not found', 404);
        }

        $admin = $request->attributes->get('admin') ?? [];
        if ($resource === 'admins' && ($admin['role'] ?? '') !== 'superadmin') {
            return $this->error('Only a super administrator can manage admin users', 403);
        }

        $isOrders = $resource === 'orders';
        $store = $this->store->store();
        $items = $isOrders ? $this->store->orders() : ($store[$resource] ?? []);
        $shouldSync = in_array($resource, ['products', 'categories', 'collections'], true);

        $save = function (array $items) use ($isOrders, $store, $shouldSync, $resource): void {
            if ($isOrders) {
                $this->store->saveOrders($items);
            } else {
                $store[$resource] = $items;
                if ($shouldSync) {
                    $this->store->syncStorefront($store);
                }
                $this->store->saveStore($store);
            }
        };

        if ($key === null && $request->isMethod('GET')) {
            return $this->json($isObject ? $items : array_values($items));
        }

        if ($key === null && $request->isMethod('POST')) {
            $body = $this->body($request);
            $body = $this->normaliseResourceBody($resource, $body, $items);
            if ($body === null) {
                return $this->error($this->lastError, 422);
            }
            $item = array_merge($body, [
                'id' => $this->text($body['id'] ?? '') !== '' ? $this->text($body['id']) : $resource.'-'.uniqid(),
                'createdAt' => $this->text($body['createdAt'] ?? '') !== '' ? $this->text($body['createdAt']) : $this->store->nowIso(),
            ]);
            array_unshift($items, $item);
            $save($items);

            return $this->json($item, 201);
        }

        $index = $key === null ? null : $this->findIndex($items, $key);
        if ($key !== null && $request->isMethod('GET')) {
            return $index === null
                ? $this->error('Not found', 404)
                : $this->json($items[$index]);
        }

        if ($key !== null && ($request->isMethod('PATCH') || $request->isMethod('PUT'))) {
            if ($index === null) {
                return $this->error('Not found', 404);
            }
            $body = $this->normaliseResourceBody($resource, $this->body($request), $items, (string) $key);
            if ($body === null) {
                return $this->error($this->lastError, 422);
            }
            $items[$index] = array_merge($items[$index], $body, ['updatedAt' => $this->store->nowIso()]);
            $save($items);

            return $this->json($items[$index]);
        }

        if ($key !== null && $request->isMethod('DELETE')) {
            if ($index === null) {
                return $this->error('Not found', 404);
            }
            $removed = $items[$index];
            array_splice($items, $index, 1);
            $save($items);

            return $this->json($removed);
        }

        return $this->error('Not found', 404);
    }

    /** @return array<string, mixed> */
    private function body(Request $request): array
    {
        $body = $request->json()->all();

        return is_array($body) ? $body : [];
    }

    /** @return array<string, mixed>|null */
    private function normaliseResourceBody(string $resource, array $body, array $items, ?string $currentKey = null): ?array
    {
        if ($resource === 'orders' && isset($body['status'])) {
            if (! in_array($body['status'], self::ORDER_STATUSES, true)) {
                $this->lastError = 'Invalid order status';

                return null;
            }
        }

        if (! in_array($resource, ['pages', 'posts'], true)) {
            return $body;
        }

        $title = trim($this->text($body['title'] ?? ''));
        if ($title === '') {
            $this->lastError = 'A title is required';

            return null;
        }
        $body['title'] = $title;

        $slug = $this->slugify($this->text($body['slug'] ?? '') ?: $title);
        if ($slug === '') {
            $this->lastError = 'A valid slug is required';

            return null;
        }
        foreach ($items as $item) {
            if (($item['slug'] ?? '') !== $slug) {
                continue;
            }
            if ($currentKey !== null && $this->store->itemKey($item) === $currentKey) {
                continue;
            }
            $this->lastError = 'That slug is already used by another page or post';

            return null;
        }
        $body['slug'] = $slug;
        $body['status'] = $this->text($body['status'] ?? '') ?: 'Draft';

        if ($resource === 'posts'
            && mb_strtolower((string) $body['status']) === 'published'
            && $this->text($body['publishedAt'] ?? '') === '') {
            $body['publishedAt'] = $this->store->nowIso();
        }

        return $body;
    }

    private function slugify(string $value): string
    {
        $slug = mb_strtolower(trim($value));
        $slug = preg_replace('/[^a-z0-9]+/u', '-', $slug) ?? '';

        return trim($slug, '-');
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function json(array $data, int $status = 200): JsonResponse
    {
        return response()->json($data, $status);
    }

    private function error(string $message, int $status): JsonResponse
    {
        return $this->json(['error' => $message], $status);
    }

    private function text(mixed $value): string
    {
        return is_scalar($value) ? (string) $value : '';
    }

    /**
     * @param  array<int, array<string, mixed>>  $items
     */
    private function findIndex(array $items, string $key): ?int
    {
        foreach ($items as $index => $item) {
            if (is_array($item) && $this->store->itemKey($item) === $key) {
                return $index;
            }
        }

        return null;
    }

    /** @return array{0: int, 1: int} */
    private function periodBounds(string $period): array
    {
        $day = 86400;
        $days = [
            'today' => 0,
            'yesterday' => 1,
            'last_7_days' => 7,
            'last_30_days' => 30,
            'last_3_months' => 90,
            'last_6_months' => 180,
            'last_360_days' => 360,
        ];
        $from = 0;
        $to = PHP_INT_MAX;

        if (array_key_exists($period, $days)) {
            $from = time() - $days[$period] * $day;
        } elseif ($period === 'this_year') {
            $from = mktime(0, 0, 0, 1, 1, (int) date('Y'));
        } elseif ($period === 'last_year') {
            $year = (int) date('Y') - 1;
            $from = mktime(0, 0, 0, 1, 1, $year);
            $to = mktime(0, 0, 0, 1, 1, $year + 1);
        } elseif (str_starts_with($period, 'custom_')) {
            $parts = explode('_', $period);
            $from = isset($parts[1]) ? (strtotime($parts[1]) ?: 0) : 0;
            $to = isset($parts[2]) ? (strtotime($parts[2]) ?: PHP_INT_MAX) : PHP_INT_MAX;
        }

        return [$from, $to];
    }
}
