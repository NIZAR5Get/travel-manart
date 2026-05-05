<?php
// database/migrations/2024_01_01_000002_create_trips_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('trips', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->text('highlights')->nullable(); // JSON stored as text
            $table->string('country', 100);
            $table->string('city', 100);
            $table->decimal('price', 10, 2);
            $table->integer('duration_days');
            $table->integer('max_participants')->default(20);
            $table->string('image')->nullable();
            $table->json('gallery')->nullable();
            $table->string('category', 100)->default('Adventure');
            $table->decimal('rating', 3, 2)->default(0);
            $table->integer('reviews_count')->default(0);
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);
            $table->string('difficulty')->nullable(); // Easy, Moderate, Hard
            $table->json('included')->nullable();  // What's included
            $table->json('excluded')->nullable();  // What's not included
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('trips');
    }
};
