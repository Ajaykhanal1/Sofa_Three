<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Issues and verifies customer API tokens.
 *
 * The tokens use the standard `personal_access_tokens` table and the Sanctum
 * wire format (`<id>|<secret>` with a SHA-256 hash stored in the database),
 * so they stay compatible with any future Sanctum upgrade.
 */
class CustomerTokenService
{
    /** Issue a token for the user and return the plaintext `id|secret` pair. */
    public function issue(User $user, string $name = 'customer'): string
    {
        $secret = Str::random(40);

        $id = DB::table('personal_access_tokens')->insertGetId([
            'tokenable_type' => User::class,
            'tokenable_id' => $user->getKey(),
            'name' => $name,
            'token' => hash('sha256', $secret),
            'abilities' => '["*"]',
            'last_used_at' => now(),
            'expires_at' => null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return $id.'|'.$secret;
    }

    /** Resolve a plaintext token to its owner, or null when it is not valid. */
    public function find(string $token): ?User
    {
        if ($token === '' || ! str_contains($token, '|')) {
            return null;
        }

        [$id, $secret] = explode('|', $token, 2);
        $record = DB::table('personal_access_tokens')->find((int) $id);

        if ($record === null || ! hash_equals((string) $record->token, hash('sha256', $secret))) {
            return null;
        }

        if ($record->expires_at !== null && strtotime((string) $record->expires_at) < time()) {
            return null;
        }

        DB::table('personal_access_tokens')
            ->where('id', $record->id)
            ->update(['last_used_at' => now(), 'updated_at' => now()]);

        return User::find($record->tokenable_id);
    }

    /** Delete the token row so it can no longer be used. */
    public function revoke(string $token): void
    {
        if ($token === '' || ! str_contains($token, '|')) {
            return;
        }

        [$id] = explode('|', $token, 2);
        DB::table('personal_access_tokens')->where('id', (int) $id)->delete();
    }
}
