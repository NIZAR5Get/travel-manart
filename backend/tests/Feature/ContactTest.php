<?php
// tests/Feature/ContactTest.php

namespace Tests\Feature;

use App\Models\Contact;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactTest extends TestCase
{
    use RefreshDatabase;

    public function test_anyone_can_submit_contact_form(): void
    {
        $this->postJson('/api/contacts', [
            'name'    => 'Jane Doe',
            'email'   => 'jane@example.com',
            'subject' => 'Custom tour enquiry',
            'message' => 'I would love to plan a custom trip to South America.',
        ])->assertStatus(201)
          ->assertJsonFragment(['message' => 'Your message has been sent successfully!']);

        $this->assertDatabaseHas('contacts', ['email' => 'jane@example.com']);
    }

    public function test_contact_validation_fails_with_missing_fields(): void
    {
        $this->postJson('/api/contacts', ['name' => 'Jane'])
             ->assertStatus(422)
             ->assertJsonStructure(['errors' => ['email', 'subject', 'message']]);
    }

    public function test_admin_can_list_contacts(): void
    {
        $admin = User::factory()->admin()->create();
        Contact::factory()->count(5)->create();
        $token = $admin->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->getJson('/api/admin/contacts')
             ->assertOk()
             ->assertJsonPath('total', 5);
    }

    public function test_admin_can_mark_contact_as_read(): void
    {
        $admin   = User::factory()->admin()->create();
        $contact = Contact::factory()->create(['is_read' => false]);
        $token   = $admin->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->patchJson("/api/admin/contacts/{$contact->id}/read")
             ->assertOk()
             ->assertJsonFragment(['is_read' => true]);
    }

    public function test_regular_user_cannot_access_admin_contacts(): void
    {
        $user  = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
             ->getJson('/api/admin/contacts')
             ->assertStatus(403);
    }
}
