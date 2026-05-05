<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Ajouter les nouveaux champs après la colonne 'phone'
            $table->string('identity_number')->nullable()->after('phone');
            $table->string('passport_number')->nullable()->after('identity_number');
            $table->integer('age')->nullable()->after('passport_number');
            $table->enum('gender', ['male', 'female'])->nullable()->after('age');
            $table->string('nationality')->nullable()->after('gender');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Supprimer les champs si on annule la migration
            $table->dropColumn([
                'identity_number',
                'passport_number',
                'age',
                'gender',
                'nationality'
            ]);
        });
    }
};