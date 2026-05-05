<?php
// app/Http/Resources/BookingResource.php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'                 => $this->id,
            'booking_reference'  => $this->booking_reference,
            'booking_date'       => $this->booking_date?->toDateString(),
            'participants'       => $this->participants,
            'total_price'        => (float) $this->total_price,
            'status'             => $this->status,
            'notes'              => $this->notes,
            'trip'               => $this->whenLoaded('trip', fn() => [
                'id'            => $this->trip->id,
                'title'         => $this->trip->title,
                'slug'          => $this->trip->slug,
                'image'         => $this->trip->image,
                'country'       => $this->trip->country,
                'city'          => $this->trip->city,
                'category'      => $this->trip->category,
                'duration_days' => $this->trip->duration_days,
            ]),
            'user'               => $this->whenLoaded('user', fn() => [
                'id'    => $this->user->id,
                'name'  => $this->user->name,
                'email' => $this->user->email,
            ]),
            'created_at'         => $this->created_at?->toISOString(),
        ];
    }
}


// ─────────────────────────────────────────────────────────────
// app/Http/Resources/UserResource.php
// ─────────────────────────────────────────────────────────────

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->id,
            'name'           => $this->name,
            'email'          => $this->email,
            'role'           => $this->role,
            'avatar'         => $this->avatar,
            'phone'          => $this->phone,
            'bookings_count' => $this->whenCounted('bookings'),
            'created_at'     => $this->created_at?->toISOString(),
        ];
    }
}
