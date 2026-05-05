<?php
// app/Http/Controllers/Api/FavoriteController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function index(Request $request)
    {
        $favorites = $request->user()->favorites()->get();
        return response()->json($favorites);
    }

    public function toggle(Request $request, $tripId)
    {
        $user = $request->user();

        $result = $user->favorites()->toggle($tripId);

        $isFavorited = count($result['attached']) > 0;

        return response()->json([
            'is_favorited' => $isFavorited,
            'message'      => $isFavorited ? 'Added to favorites' : 'Removed from favorites',
        ]);
    }

    public function check(Request $request, $tripId)
    {
        $isFavorited = $request->user()->favorites()
            ->where('trip_id', $tripId)
            ->exists();

        return response()->json(['is_favorited' => $isFavorited]);
    }
}
