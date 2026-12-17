<?php

namespace Tests\Concerns;

use Illuminate\Support\Facades\DB;
use PDO;

/**
 * Runs a test against a dedicated MySQL database.
 *
 * The SQLite driver is not available in every environment, and the shop needs
 * MySQL, so the tests that touch the database use their own database and
 * never the live one.
 */
trait UsesTestDatabase
{
    private ?string $originalConnection = null;

    protected function useTestDatabase(): bool
    {
        $this->originalConnection = (string) config('database.default');

        config([
            'database.connections.mysql_test' => array_merge(
                config('database.connections.mysql'),
                ['database' => 'sofa_one_test'],
            ),
            'database.default' => 'mysql_test',
        ]);

        if (! $this->createTestDatabase()) {
            $this->restoreConnection();

            return false;
        }

        $this->artisan('migrate:fresh', ['--force' => true])->assertSuccessful();

        return true;
    }

    protected function restoreConnection(): void
    {
        if ($this->originalConnection !== null) {
            config(['database.default' => $this->originalConnection]);
        }
    }

    /** Empties the tables a test writes to. */
    protected function resetTables(): void
    {
        DB::table('personal_access_tokens')->delete();
        DB::table('users')->delete();
    }

    private function createTestDatabase(): bool
    {
        $connection = (array) config('database.connections.mysql_test');

        try {
            $pdo = new PDO(
                sprintf('mysql:host=%s;port=%s;charset=utf8mb4', $connection['host'], $connection['port']),
                (string) $connection['username'],
                (string) $connection['password'],
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION],
            );
            $pdo->exec(sprintf(
                'CREATE DATABASE IF NOT EXISTS `%s` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci',
                $connection['database'],
            ));
        } catch (\Throwable) {
            return false;
        }

        return true;
    }
}
