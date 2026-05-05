<?php
// app/Http/Resources/TripResource.php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TripResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'               => $this->id,
            'title'            => $this->title,
            'slug'             => $this->slug,
            'description'      => $this->description,
            'highlights'       => $this->highlights,
            'country'          => $this->country,
            'city'             => $this->city,
            'price'            => (float) $this->price,
            'duration_days'    => $this->duration_days,
            'max_participants' => $this->max_participants,
            'image'            => $this->image,
            'gallery'          => $this->gallery ?? [],
            'category'         => $this->category,
            'rating'           => (float) $this->rating,
            'reviews_count'    => $this->reviews_count,
            'difficulty'       => $this->difficulty,
            'is_featured'      => (bool) $this->is_featured,
            'is_active'        => (bool) $this->is_active,
            'included'         => $this->included ?? [],
            'excluded'         => $this->excluded ?? [],
            'created_at'       => $this->created_at?->toISOString(),
            'updated_at'       => $this->updated_at?->toISOString(),
        ];
    }
}
