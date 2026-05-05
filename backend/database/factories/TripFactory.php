<?php
// database/factories/TripFactory.php

namespace Database\Factories;

use App\Models\Trip;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class TripFactory extends Factory
{
    protected $model = Trip::class;

    private static array $unsplashImages = [
        'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
        'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800',
    ];

    public function definition(): array
    {
        $title = $this->faker->unique()->words(3, true);

        return [
            'title'            => ucwords($title),
            'slug'             => Str::slug($title) . '-' . Str::random(4),
            'description'      => $this->faker->paragraphs(3, true),
            'highlights'       => implode('|', $this->faker->words(5)),
            'country'          => $this->faker->country(),
            'city'             => $this->faker->city(),
            'price'            => $this->faker->randomFloat(2, 500, 8000),
            'duration_days'    => $this->faker->numberBetween(3, 21),
            'max_participants' => $this->faker->numberBetween(8, 30),
            'image'            => $this->faker->randomElement(self::$unsplashImages),
            'gallery'          => [],
            'category'         => $this->faker->randomElement(['Adventure', 'Beach', 'Cultural', 'Wildlife', 'Wellness']),
            'rating'           => $this->faker->randomFloat(1, 3.5, 5.0),
            'reviews_count'    => $this->faker->numberBetween(0, 500),
            'is_featured'      => $this->faker->boolean(20),
            'is_active'        => true,
            'difficulty'       => $this->faker->randomElement(['Easy', 'Moderate', 'Hard']),
            'included'         => ['Hotel', 'Breakfast', 'Guide', 'Transfers'],
            'excluded'         => ['Flights', 'Insurance', 'Dinners'],
        ];
    }

    public function featured(): static
    {
        return $this->state(['is_featured' => true]);
    }

    public function inactive(): static
    {
        return $this->state(['is_active' => false]);
    }
}
