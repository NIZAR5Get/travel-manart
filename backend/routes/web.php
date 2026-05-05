<?php
// routes/web.php
// This project is API-only. The frontend is served by Vite (React).
// All application routes are defined in routes/api.php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name'    => 'Voyageur API',
        'version' => '1.0.0',
        'docs'    => '/api',
        'status'  => 'running',
    ]);
});
