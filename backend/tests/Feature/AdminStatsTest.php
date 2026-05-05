<?php
// tests/Feature/AdminStatsTest.php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\Contact;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminStatsTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_dashboard_stats(): void
    {
        $admin = User::factory()->admin()->create();
        User::factory()->count(5)->create();
        Trip::factory()->count(10)->create(['is_active' => true]);
        Contact::factory()->count(3)->unread()->create();
        $token = $admin->createToken('test')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer {$token}")
                         ->getJson('/api/admin/stats');

        $response->assertOk()
                 ->assertJsonStructure([
                     'stats' => [
                         'total_bookings',
                         'total_revenue',
                         'total_users',
                         'total_trips',
                         'pending_bookings',
                         'unread_contacts',
                     ],
                     'monthly_revenue',
                     'top_trips',
                     'recent_bookings',
                 ]);

        $this->assertEquals(5, $response->json('stats.total_users'));
        $this->assertEquals(10, $response->json('stats.total_trips'));
        $this->assertEquals(3, $response->json('stats.unread_contacts'));
    }

    public function test_admin_can_list_users(): void
    {
        $admin = User::factory()->admin()->create();
        User::factory()->count(8)->create();
        $token = $admin->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->getJson('/api/admin/users')
             ->assertOk()
             ->assertJsonPath('total', 8);
    }

    public function test_admin_can_delete_user(): void
    {
        $admin  = User::factory()->admin()->create();
        $target = User::factory()->create();
        $token  = $admin->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->deleteJson("/api/admin/users/{$target->id}")
             ->assertOk();

        $this->assertDatabaseMissing('users', ['id' => $target->id]);
    }

    public function test_cannot_delete_admin_user(): void
    {
        $admin1 = User::factory()->admin()->create();
        $admin2 = User::factory()->admin()->create();
        $token  = $admin1->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->deleteJson("/api/admin/users/{$admin2->id}")
             ->assertStatus(403);
    }
}
