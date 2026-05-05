<?php
// app/Http/Controllers/Api/AdminController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Contact;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function stats()
    {
        $totalBookings  = Booking::count();
        $totalRevenue   = Booking::whereIn('status', ['confirmed', 'completed'])->sum('total_price');
        $totalUsers     = User::where('role', 'user')->count();
        $totalTrips     = Trip::count();
        $pendingBookings = Booking::where('status', 'pending')->count();
        $unreadContacts  = Contact::where('is_read', false)->count();

        // Monthly revenue (last 6 months)
        $monthlyRevenue = Booking::whereIn('status', ['confirmed', 'completed'])
            ->where('created_at', '>=', now()->subMonths(6))
            ->select(
                DB::raw('YEAR(created_at) as year'),
                DB::raw('MONTH(created_at) as month'),
                DB::raw('SUM(total_price) as revenue'),
                DB::raw('COUNT(*) as bookings')
            )
            ->groupBy('year', 'month')
            ->orderBy('year')
            ->orderBy('month')
            ->get();

        // Top trips by bookings
        $topTrips = Trip::withCount('bookings')
            ->orderByDesc('bookings_count')
            ->take(5)
            ->get();

        // Recent bookings
        $recentBookings = Booking::with(['user', 'trip'])
            ->latest()
            ->take(10)
            ->get();

        return response()->json([
            'stats' => [
                'total_bookings'  => $totalBookings,
                'total_revenue'   => round($totalRevenue, 2),
                'total_users'     => $totalUsers,
                'total_trips'     => $totalTrips,
                'pending_bookings' => $pendingBookings,
                'unread_contacts'  => $unreadContacts,
            ],
            'monthly_revenue' => $monthlyRevenue,
            'top_trips'       => $topTrips,
            'recent_bookings' => $recentBookings,
        ]);
    }

    public function users(Request $request)
    {
        $users = User::withCount('bookings')
            ->where('role', 'user')
            ->latest()
            ->paginate(20);

        return response()->json($users);
    }

    public function updateUserRole(Request $request, $id)
    {
        $request->validate(['role' => 'required|in:user,admin']);

        $user = User::findOrFail($id);
        $user->update(['role' => $request->role]);

        return response()->json($user->fresh());
    }

    public function deleteUser($id)
    {
        $user = User::findOrFail($id);
        if ($user->role === 'admin') {
            return response()->json(['message' => 'Cannot delete admin users'], 403);
        }
        $user->delete();
        return response()->json(['message' => 'User deleted']);
    }
}
