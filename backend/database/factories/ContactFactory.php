<?php
// database/factories/ContactFactory.php

namespace Database\Factories;

use App\Models\Contact;
use Illuminate\Database\Eloquent\Factories\Factory;

class ContactFactory extends Factory
{
    protected $model = Contact::class;

    public function definition(): array
    {
        return [
            'name'    => $this->faker->name(),
            'email'   => $this->faker->safeEmail(),
            'subject' => $this->faker->sentence(4),
            'message' => $this->faker->paragraphs(2, true),
            'is_read' => $this->faker->boolean(30),
        ];
    }

    public function unread(): static
    {
        return $this->state(['is_read' => false]);
    }

    public function read(): static
    {
        return $this->state(['is_read' => true]);
    }
}
