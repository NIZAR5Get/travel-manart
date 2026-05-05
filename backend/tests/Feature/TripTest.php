<?php
// tests/Feature/TripTest.php

namespace Tests\Feature;

use App\Models\Trip;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TripTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_list_active_trips(): void
    {
        Trip::factory()->count(5)->create(['is_active' => true]);
        Trip::factory()->count(2)->create(['is_active' => false]);

        $this->getJson('/api/trips')
             ->assertOk()
             ->assertJsonPath('total', 5);
    }

    public function test_can_filter_trips_by_category(): void
    {
        Trip::factory()->count(3)->create(['category' => 'Beach', 'is_active' => true]);
        Trip::factory()->count(2)->create(['category' => 'Adventure', 'is_active' => true]);

        $this->getJson('/api/trips?category=Beach')
             ->assertOk()
             ->assertJsonPath('total', 3);
    }

    public function test_can_search_trips(): void
    {
        Trip::factory()->create(['title' => 'Amazing Bali Adventure', 'is_active' => true]);
        Trip::factory()->create(['title' => 'Paris City Tour', 'is_active' => true]);

        $this->getJson('/api/trips?search=Bali')
             ->assertOk()
             ->assertJsonPath('total', 1);
    }

    public function test_can_view_single_trip(): void
    {
        $trip = Trip::factory()->create(['is_active' => true]);

        $this->getJson("/api/trips/{$trip->slug}")
             ->assertOk()
             ->assertJsonFragment(['id' => $trip->id]);
    }

    public function test_admin_can_create_trip(): void
    {
        $admin = User::factory()->admin()->create();
        $token = $admin->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->postJson('/api/admin/trips', [
                 'title'            => 'New Test Trip',
                 'description'      => 'A wonderful test trip description.',
                 'country'          => 'Spain',
                 'city'             => 'Barcelona',
                 'price'            => 1299,
                 'duration_days'    => 7,
                 'max_participants' => 20,
                 'category'         => 'Cultural',
             ])
             ->assertStatus(201)
             ->assertJsonFragment(['title' => 'New Test Trip']);
    }

    public function test_regular_user_cannot_create_trip(): void
    {
        $user  = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->postJson('/api/admin/trips', ['title' => 'Hack'])
             ->assertStatus(403);
    }

    public function test_admin_can_delete_trip(): void
    {
        $admin = User::factory()->admin()->create();
        $trip  = Trip::factory()->create();
        $token = $admin->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->deleteJson("/api/admin/trips/{$trip->id}")
             ->assertOk();

        $this->assertDatabaseMissing('trips', ['id' => $trip->id]);
    }
}
