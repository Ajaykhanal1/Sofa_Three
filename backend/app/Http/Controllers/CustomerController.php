<?php

namespace App\Http\Controllers;

use App\Mail\PasswordResetCode;
use App\Models\User;
use App\Services\CustomerTokenService;
use App\Services\StoreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

class CustomerController extends Controller
{
    public function __construct(
        private CustomerTokenService $tokens,
        private StoreService $store,
    ) {}

    public function register(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $name = trim((string) ($body['name'] ?? ''));
        $email = mb_strtolower(trim((string) ($body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');
        $phone = trim((string) ($body['phone'] ?? ''));

        $errors = [];
        if ($name === '') {
            $errors['name'] = ['Please enter your name.'];
        }
        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = ['Please enter a valid email address.'];
        }
        if (mb_strlen($password) < 8) {
            $errors['password'] = ['Password must be at least 8 characters long.'];
        }
        if ($errors !== []) {
            return response()->json(['message' => 'Please fix the highlighted fields.', 'errors' => $errors], 422);
        }

        if (User::where('email', $email)->exists()) {
            return response()->json([
                'message' => 'An account with that email already exists.',
                'errors' => ['email' => ['An account with that email already exists.']],
            ], 422);
        }

        $user = User::create([
            'name' => $name,
            'email' => $email,
            'password' => $password,
            'phone' => $phone !== '' ? $phone : null,
            'role' => 'user',
            'email_verified_at' => now(),
        ]);

        return response()->json([
            'token' => $this->tokens->issue($user),
            'user' => $this->publicUser($user),
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $email = mb_strtolower(trim((string) ($body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');

        if ($email === '' || $password === '') {
            return response()->json(['message' => 'Email and password are required.'], 422);
        }

        $user = User::where('email', $email)->first();

        if ($user === null || ! Hash::check($password, (string) $user->password)) {
            return response()->json(['message' => 'The email or password is incorrect.'], 401);
        }

        return response()->json([
            'token' => $this->tokens->issue($user),
            'user' => $this->publicUser($user),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $this->tokens->revoke($this->bearer($request));

        return response()->json(['ok' => true]);
    }

    public function account(Request $request): JsonResponse
    {
        $user = $request->attributes->get('customer');

        return response()->json([
            'user' => $this->publicUser($user),
            'orders' => $this->ordersFor($user),
        ]);
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $user = $request->attributes->get('customer');
        $body = $this->body($request);
        $name = trim((string) ($body['name'] ?? $user->name));
        $email = mb_strtolower(trim((string) ($body['email'] ?? $user->email)));
        $phone = trim((string) ($body['phone'] ?? ($user->phone ?? '')));

        $errors = [];
        if ($name === '') {
            $errors['name'] = ['Please enter your name.'];
        }
        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = ['Please enter a valid email address.'];
        }
        if ($errors !== []) {
            return response()->json(['message' => 'Please fix the highlighted fields.', 'errors' => $errors], 422);
        }

        $taken = User::where('email', $email)->where('id', '!=', $user->getKey())->exists();
        if ($taken) {
            return response()->json([
                'message' => 'That email address is already in use.',
                'errors' => ['email' => ['That email address is already in use.']],
            ], 422);
        }

        $user->name = $name;
        $user->email = $email;
        $user->phone = $phone !== '' ? $phone : null;
        $user->save();

        return response()->json(['user' => $this->publicUser($user)]);
    }

    public function changePassword(Request $request): JsonResponse
    {
        $user = $request->attributes->get('customer');
        $body = $this->body($request);
        $current = (string) ($body['currentPassword'] ?? '');
        $password = (string) ($body['newPassword'] ?? '');

        if (! Hash::check($current, (string) $user->password)) {
            return response()->json(['message' => 'Your current password is incorrect.'], 422);
        }
        if (mb_strlen($password) < 8) {
            return response()->json(['message' => 'The new password must be at least 8 characters long.'], 422);
        }

        $user->password = $password;
        $user->save();

        return response()->json(['ok' => true]);
    }

    public function newsletter(Request $request): JsonResponse
    {
        $email = mb_strtolower(trim((string) ($this->body($request)['email'] ?? '')));

        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return response()->json(['message' => 'Please enter a valid email address.'], 422);
        }

        $already = DB::table('newsletter_subscribers')->where('email', $email)->exists();

        if (! $already) {
            DB::table('newsletter_subscribers')->insert([
                'email' => $email,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        return response()->json(['ok' => true, 'email' => $email, 'alreadySubscribed' => $already]);
    }

    /**
     * Start a password reset.
     *
     * The answer is the same whether or not the address has an account, so the
     * form cannot be used to find out who is a customer.
     */
    public function requestPasswordReset(Request $request): JsonResponse
    {
        $email = mb_strtolower(trim((string) ($this->body($request)['email'] ?? '')));

        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return response()->json(['message' => 'Please enter a valid email address.'], 422);
        }

        $user = User::where('email', $email)->first();

        if ($user !== null) {
            $code = (string) random_int(100000, 999999);
            Cache::put($this->resetKey($code), [
                'userId' => $user->getKey(),
                'expiresAt' => now()->addMinutes(15)->timestamp,
            ], now()->addMinutes(15));

            try {
                Mail::to($user->email)->send(new PasswordResetCode($code));
            } catch (\Throwable $exception) {
                report($exception);
            }
        }

        return response()->json([
            'ok' => true,
            'message' => 'If an account exists for that address, a reset code is on its way.',
        ]);
    }

    /** Finish a password reset with the code from the email. */
    public function confirmPasswordReset(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $code = trim((string) ($body['code'] ?? ''));
        $password = (string) ($body['password'] ?? '');

        if (! preg_match('/^\d{6}$/', $code)) {
            return response()->json(['message' => 'Enter the 6-digit code from the email.'], 422);
        }
        if (mb_strlen($password) < 8) {
            return response()->json(['message' => 'The new password must be at least 8 characters long.'], 422);
        }

        $pending = Cache::get($this->resetKey($code));
        if (! is_array($pending) || (int) ($pending['expiresAt'] ?? 0) < time()) {
            return response()->json(['message' => 'That code has expired. Please request a new one.'], 422);
        }
        Cache::forget($this->resetKey($code));

        $user = User::find($pending['userId'] ?? null);
        if (! $user instanceof User) {
            return response()->json(['message' => 'That code is no longer valid.'], 422);
        }

        $user->password = $password;
        $user->save();

        // Every session that was signed in with the old password stops working.
        DB::table('personal_access_tokens')
            ->where('tokenable_type', User::class)
            ->where('tokenable_id', $user->getKey())
            ->delete();

        return response()->json(['ok' => true]);
    }

    private function resetKey(string $code): string
    {
        return 'customer-password-reset.'.$code;
    }

    /** @return array<int, array<string, mixed>> */
    private function ordersFor(User $user): array
    {
        $email = mb_strtolower((string) $user->email);

        return array_values(array_filter(
            $this->store->orders(),
            fn (array $order): bool => mb_strtolower((string) ($order['customer']['email'] ?? '')) === $email,
        ));
    }

    /** @return array<string, mixed> */
    private function publicUser(User $user): array
    {
        return [
            'id' => (string) $user->getKey(),
            'name' => (string) $user->name,
            'email' => (string) $user->email,
            'phone' => (string) ($user->phone ?? ''),
            'role' => (string) ($user->role ?? 'user'),
            'createdAt' => optional($user->created_at)->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    private function body(Request $request): array
    {
        $body = $request->json()->all();

        return is_array($body) ? $body : [];
    }

    private function bearer(Request $request): string
    {
        $header = (string) $request->header('Authorization');

        return str_starts_with($header, 'Bearer ') ? trim(substr($header, 7)) : '';
    }
}
