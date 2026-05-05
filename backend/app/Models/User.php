<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'avatar',
        'phone',
        'identity_number',    // ← Ajouter ceci
        'passport_number',    // ← Ajouter ceci
        'age',                // ← Ajouter ceci
        'gender',             // ← Ajouter ceci
        'nationality',        // ← Ajouter ceci
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    // Ajouter des mutators pour les valeurs (optionnel)
    public function setGenderAttribute($value)
    {
        $this->attributes['gender'] = strtolower($value);
    }

    public function setNationalityAttribute($value)
    {
        $this->attributes['nationality'] = ucfirst($value);
    }

    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function favorites()
    {
        return $this->belongsToMany(Trip::class, 'favorites')
                    ->withTimestamps();
    }
}