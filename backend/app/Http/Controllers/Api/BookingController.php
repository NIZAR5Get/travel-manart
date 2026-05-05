<?php
// app/Http/Controllers/Api/BookingController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Trip;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $bookings = $request->user()
            ->bookings()
            ->with('trip')
            ->latest()
            ->get();

        return response()->json($bookings);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'trip_id'      => 'required|exists:trips,id',
            'booking_date' => 'required|date|after:today',
            'participants' => 'required|integer|min:1',
            'notes'        => 'nullable|string',
        ]);

        $trip = Trip::findOrFail($validated['trip_id']);

        // Check capacity
        $existingParticipants = Booking::where('trip_id', $trip->id)
            ->where('booking_date', $validated['booking_date'])
            ->whereIn('status', ['pending', 'confirmed'])
            ->sum('participants');

        if ($existingParticipants + $validated['participants'] > $trip->max_participants) {
            return response()->json([
                'message' => 'Not enough spots available for this date.'
            ], 422);
        }

        $booking = Booking::create([
            'user_id'      => $request->user()->id,
            'trip_id'      => $validated['trip_id'],
            'booking_date' => $validated['booking_date'],
            'participants' => $validated['participants'],
            'total_price'  => $trip->price * $validated['participants'],
            'notes'        => $validated['notes'] ?? null,
            'status'       => 'pending',
        ]);

        return response()->json($booking->load('trip'), 201);
    }

    public function show(Request $request, $id)
    {
        $booking = Booking::where('user_id', $request->user()->id)
            ->with('trip')
            ->findOrFail($id);

        return response()->json($booking);
    }

    public function cancel(Request $request, $id)
    {
        $booking = Booking::where('user_id', $request->user()->id)->findOrFail($id);

        if (!in_array($booking->status, ['pending', 'confirmed'])) {
            return response()->json(['message' => 'Cannot cancel this booking'], 422);
        }

        $booking->update(['status' => 'cancelled']);
        return response()->json($booking->fresh());
    }

    // Admin
    public function adminIndex(Request $request)
    {
        $query = Booking::with(['user', 'trip'])->latest();

        if ($status = $request->get('status')) {
            $query->where('status', $status);
        }

        $bookings = $query->paginate(20);
        return response()->json($bookings);
    }

    public function updateStatus(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);

        $request->validate([
            'status' => 'required|in:pending,confirmed,cancelled,completed',
        ]);

        $booking->update(['status' => $request->status]);
        return response()->json($booking->fresh()->load(['user', 'trip']));
    }
}
