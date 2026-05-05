<?php
// app/Models/Booking.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'trip_id', 'booking_date', 'participants',
        'total_price', 'status', 'notes', 'booking_reference',
    ];

    protected $casts = [
        'booking_date' => 'date',
        'total_price'  => 'float',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($booking) {
            $booking->booking_reference = 'VYG-' . strtoupper(Str::random(8));
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function trip()
    {
        return $this->belongsTo(Trip::class);
    }
}

// ─────────────────────────────────────────────────────────────
// NOTE: Save separately as app/Models/Contact.php
// ─────────────────────────────────────────────────────────────
