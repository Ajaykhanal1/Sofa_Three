<?php

namespace App\Http\Middleware;

use App\Services\StoreService;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminToken
{
    public function __construct(private StoreService $store) {}

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $admin = $this->adminForToken((string) $request->header('Authorization'));
        if ($admin === null) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $request->attributes->set('admin', $admin);

        return $next($request);
    }

    /**
     * @param  array<string, mixed>  $admin
     */
    public static function tokenFor(array $admin): string
    {
        return hash_hmac(
            'sha256',
            (string) ($admin['id'] ?? '').'|'.(string) ($admin['password'] ?? ''),
            (string) config('admin.token'),
        );
    }

    /**
     * @return array<string, mixed>|null
     */
    private function adminForToken(string $header): ?array
    {
        if (! str_starts_with($header, 'Bearer ')) {
            return null;
        }

        $token = trim(substr($header, 7));
        foreach ($this->store->store()['admins'] ?? [] as $admin) {
            if (! is_array($admin)) {
                continue;
            }
            if (hash_equals(self::tokenFor($admin), $token)) {
                unset($admin['password']);

                return $admin;
            }
        }

        return null;
    }
}
