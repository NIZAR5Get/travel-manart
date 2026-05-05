<?php
// database/factories/BookingFactory.php

namespace Database\Factories;

use App\Models\Booking;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class BookingFactory extends Factory
{
    protected $model = Booking::class;

    public function definition(): array
    {
        $trip         = Trip::factory()->create();
        $participants = $this->faker->numberBetween(1, 4);

        return [
            'user_id'           => User::factory(),
            'trip_id'           => $trip->id,
            'booking_date'      => $this->faker->dateTimeBetween('+1 month', '+1 year')->format('Y-m-d'),
            'participants'      => $participants,
            'total_price'       => $trip->price * $participants,
            'status'            => $this->faker->randomElement(['pending', 'confirmed', 'completed']),
            'booking_reference' => 'VYG-' . strtoupper(Str::random(8)),
            'notes'             => $this->faker->optional()->sentence(),
        ];
    }

    public function pending(): static
    {
        return $this->state(['status' => 'pending']);
    }

    public function confirmed(): static
    {
        return $this->state(['status' => 'confirmed']);
    }

    public function cancelled(): static
    {
        return $this->state(['status' => 'cancelled']);
    }
}
