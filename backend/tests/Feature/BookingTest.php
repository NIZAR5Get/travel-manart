<?php
// tests/Feature/BookingTest.php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BookingTest extends TestCase
{
    use RefreshDatabase;

    private function authHeader(User $user): array
    {
        return ['Authorization' => 'Bearer ' . $user->createToken('test')->plainTextToken];
    }

    public function test_user_can_create_booking(): void
    {
        $user = User::factory()->create();
        $trip = Trip::factory()->create(['price' => 1000, 'max_participants' => 10, 'is_active' => true]);

        $this->withHeaders($this->authHeader($user))
             ->postJson('/api/bookings', [
                 'trip_id'      => $trip->id,
                 'booking_date' => now()->addMonths(2)->format('Y-m-d'),
                 'participants' => 2,
             ])
             ->assertStatus(201)
             ->assertJsonFragment([
                 'total_price' => 2000.0,
                 'status'      => 'pending',
             ]);
    }

    public function test_user_can_list_own_bookings(): void
    {
        $user    = User::factory()->create();
        $other   = User::factory()->create();
        $trip    = Trip::factory()->create(['is_active' => true]);

        Booking::factory()->count(3)->create(['user_id' => $user->id,  'trip_id' => $trip->id]);
        Booking::factory()->count(2)->create(['user_id' => $other->id, 'trip_id' => $trip->id]);

        $this->withHeaders($this->authHeader($user))
             ->getJson('/api/bookings')
             ->assertOk()
             ->assertJsonCount(3);
    }

    public function test_user_can_cancel_pending_booking(): void
    {
        $user    = User::factory()->create();
        $trip    = Trip::factory()->create(['is_active' => true]);
        $booking = Booking::factory()->create([
            'user_id' => $user->id,
            'trip_id' => $trip->id,
            'status'  => 'pending',
        ]);

        $this->withHeaders($this->authHeader($user))
             ->patchJson("/api/bookings/{$booking->id}/cancel")
             ->assertOk()
             ->assertJsonFragment(['status' => 'cancelled']);
    }

    public function test_admin_can_update_booking_status(): void
    {
        $admin   = User::factory()->admin()->create();
        $user    = User::factory()->create();
        $trip    = Trip::factory()->create(['is_active' => true]);
        $booking = Booking::factory()->create([
            'user_id' => $user->id,
            'trip_id' => $trip->id,
            'status'  => 'pending',
        ]);

        $this->withHeaders($this->authHeader($admin))
             ->patchJson("/api/admin/bookings/{$booking->id}/status", ['status' => 'confirmed'])
             ->assertOk()
             ->assertJsonFragment(['status' => 'confirmed']);
    }

    public function test_cannot_book_more_than_max_participants(): void
    {
        $user = User::factory()->create();
        $trip = Trip::factory()->create([
            'max_participants' => 2,
            'is_active'        => true,
        ]);

        $this->withHeaders($this->authHeader($user))
             ->postJson('/api/bookings', [
                 'trip_id'      => $trip->id,
                 'booking_date' => now()->addMonths(2)->format('Y-m-d'),
                 'participants' => 5,
             ])
             ->assertStatus(422);
    }
}
