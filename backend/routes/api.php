<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TripController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\AdminController;
use Illuminate\Support\Facades\Route;

// Routes publiques
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::get('/trips', [TripController::class, 'index']);
Route::get('/trips/featured', [TripController::class, 'featured']);
Route::get('/trips/{slug}', [TripController::class, 'show']);
Route::get('/trips/countries', [TripController::class, 'countries']);
Route::get('/trips/categories', [TripController::class, 'categories']);

Route::post('/contacts', [ContactController::class, 'store']);

// Routes protégées (authentification requise)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/profile/update', [AuthController::class, 'updateProfile']);

    Route::get('/bookings', [BookingController::class, 'index']);
    Route::get('/bookings/{id}', [BookingController::class, 'show']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::patch('/bookings/{id}/cancel', [BookingController::class, 'cancel']);

    Route::get('/favorites', [FavoriteController::class, 'index']);
    Route::post('/favorites/{tripId}', [FavoriteController::class, 'toggle']);
    Route::get('/favorites/{tripId}/check', [FavoriteController::class, 'check']);

    // Routes Admin
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/stats', [AdminController::class, 'stats']);
        Route::get('/users', [AdminController::class, 'users']);
        Route::patch('/users/{id}/role', [AdminController::class, 'updateUserRole']);
        Route::delete('/users/{id}', [AdminController::class, 'deleteUser']);

        Route::get('/trips', [TripController::class, 'adminIndex']);
        Route::post('/trips', [TripController::class, 'store']);
        Route::put('/trips/{id}', [TripController::class, 'update']);
        Route::delete('/trips/{id}', [TripController::class, 'destroy']);

        Route::get('/bookings', [BookingController::class, 'adminIndex']);
        Route::patch('/bookings/{id}/status', [BookingController::class, 'updateStatus']);

        Route::get('/contacts', [ContactController::class, 'index']);
        Route::patch('/contacts/{id}/read', [ContactController::class, 'markRead']);
    });
});