<?php
// tests/Feature/FavoriteTest.php

namespace Tests\Feature;

use App\Models\Trip;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class FavoriteTest extends TestCase
{
    use RefreshDatabase;

    private function authHeader(User $user): array
    {
        return ['Authorization' => 'Bearer ' . $user->createToken('test')->plainTextToken];
    }

    public function test_user_can_toggle_favorite(): void
    {
        $user = User::factory()->create();
        $trip = Trip::factory()->create(['is_active' => true]);

        // Add to favorites
        $this->withHeaders($this->authHeader($user))
             ->postJson("/api/favorites/{$trip->id}")
             ->assertOk()
             ->assertJsonFragment(['is_favorited' => true]);

        // Remove from favorites
        $this->withHeaders($this->authHeader($user))
             ->postJson("/api/favorites/{$trip->id}")
             ->assertOk()
             ->assertJsonFragment(['is_favorited' => false]);
    }

    public function test_user_can_list_favorites(): void
    {
        $user  = User::factory()->create();
        $trips = Trip::factory()->count(3)->create(['is_active' => true]);
        $user->favorites()->attach($trips->pluck('id')->toArray());

        $this->withHeaders($this->authHeader($user))
             ->getJson('/api/favorites')
             ->assertOk()
             ->assertJsonCount(3);
    }

    public function test_unauthenticated_cannot_access_favorites(): void
    {
        $trip = Trip::factory()->create();

        $this->postJson("/api/favorites/{$trip->id}")
             ->assertStatus(401);
    }

    public function test_can_check_if_trip_is_favorited(): void
    {
        $user = User::factory()->create();
        $trip = Trip::factory()->create(['is_active' => true]);
        $user->favorites()->attach($trip->id);

        $this->withHeaders($this->authHeader($user))
             ->getJson("/api/favorites/{$trip->id}/check")
             ->assertOk()
             ->assertJsonFragment(['is_favorited' => true]);
    }
}
