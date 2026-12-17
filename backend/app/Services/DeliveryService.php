<?php

namespace App\Services;

/**
 * The delivery rules of the shop.
 *
 * They live in one place so the quote a customer is shown and the amount that
 * is charged can never drift apart.
 */
class DeliveryService
{
    /** The delivery charge for an order to a city. */
    public function charge(string $city, float $subtotal): float
    {
        $policy = $this->policy();

        if ($policy['freeThreshold'] > 0 && $subtotal >= $policy['freeThreshold']) {
            return 0.0;
        }

        if ($this->isFreeCity($city)) {
            return 0.0;
        }

        return round(max(0, $policy['fee']), 2);
    }

    public function isFreeCity(string $city): bool
    {
        $needle = mb_strtolower(trim($city));

        foreach ($this->policy()['freeCities'] as $name) {
            if (mb_strtolower(trim($name)) === $needle) {
                return true;
            }
        }

        return false;
    }

    /**
     * @return array{fee: float, freeThreshold: float, freeCities: array<int, string>}
     */
    public function policy(): array
    {
        $config = (array) config('store.delivery', []);

        return [
            'fee' => (float) ($config['fee'] ?? 0),
            'freeThreshold' => (float) ($config['free_threshold'] ?? 0),
            'freeCities' => array_values(array_map('strval', (array) ($config['free_cities'] ?? []))),
        ];
    }
}
