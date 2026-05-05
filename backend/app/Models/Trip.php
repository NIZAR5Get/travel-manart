<?php
// app/Models/Trip.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Trip extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'slug', 'description', 'highlights', 'country', 'city',
        'price', 'duration_days', 'max_participants', 'image', 'gallery',
        'category', 'rating', 'reviews_count', 'is_featured', 'is_active',
        'difficulty', 'included', 'excluded',
    ];

    protected $casts = [
        'gallery' => 'array',
        'included' => 'array',
        'excluded' => 'array',
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
        'price' => 'float',
        'rating' => 'float',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($trip) {
            if (empty($trip->slug)) {
                $trip->slug = Str::slug($trip->title) . '-' . Str::random(5);
            }
        });
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function favoritedBy()
    {
        return $this->belongsToMany(User::class, 'favorites')->withTimestamps();
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }
}