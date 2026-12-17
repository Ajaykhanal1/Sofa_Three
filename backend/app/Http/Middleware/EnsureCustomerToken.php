<?php

namespace App\Http\Middleware;

use App\Services\CustomerTokenService;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureCustomerToken
{
    public function __construct(private CustomerTokenService $tokens) {}

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $this->tokens->find($this->bearer($request));

        if ($user === null) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $request->attributes->set('customer', $user);

        return $next($request);
    }

    private function bearer(Request $request): string
    {
        $header = (string) $request->header('Authorization');

        return str_starts_with($header, 'Bearer ') ? trim(substr($header, 7)) : '';
    }
}
