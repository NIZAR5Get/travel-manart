<?php
// routes/console.php
// Laravel 11 schedules tasks here instead of in Kernel.php

use Illuminate\Support\Facades\Schedule;

// Send booking reminders daily at 8 AM
Schedule::command('bookings:send-reminders --days=3')->dailyAt('08:00');
Schedule::command('bookings:send-reminders --days=1')->dailyAt('08:00');

// Update trip review counts every Sunday at midnight
Schedule::command('trips:update-ratings')->weekly()->sundays()->at('00:00');

// Clear old expired tokens weekly (Sanctum personal access tokens)
Schedule::command('sanctum:prune-expired --hours=168')->weekly();
