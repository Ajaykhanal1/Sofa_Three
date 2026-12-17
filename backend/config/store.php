<?php

return [
    'data_path' => base_path('data'),
    'source_path' => base_path('../frontend/src/data/products.ts'),
    'uploads_path' => base_path('../frontend/public/uploads'),
    'public_path' => base_path('../frontend/public'),

    /*
     * Delivery rules. The server is the only place these are applied, so the
     * amount a customer is quoted always matches the amount that is charged.
     */
    'delivery' => [
        // Flat charge for a delivery address outside the free cities.
        'fee' => (float) env('DELIVERY_FEE', 2500),
        // Orders at or above this amount are delivered free everywhere.
        'free_threshold' => (float) env('FREE_DELIVERY_THRESHOLD', 100000),
        // Delivery inside these cities is always free.
        'free_cities' => array_values(array_filter(array_map(
            'trim',
            explode(',', (string) env('FREE_DELIVERY_CITIES', 'Kathmandu,Lalitpur,Bhaktapur')),
        ))),
    ],
];
