<?php
// app/Console/Commands/UpdateTripRatings.php

namespace App\Console\Commands;

use App\Models\Booking;
use App\Models\Trip;
use Illuminate\Console\Command;

/**
 * Simulates recalculating ratings from completed bookings.
 * In production you'd have a reviews table and real ratings.
 * This command updates `reviews_count` based on completed bookings.
 */
class UpdateTripRatings extends Command
{
    protected $signature   = 'trips:update-ratings';
    protected $description = 'Recalculate trip review counts based on completed bookings';

    public function handle(): int
    {
        $trips = Trip::withCount(['bookings' => fn ($q) => $q->where('status', 'completed')])->get()
        ;

        $bar = $this->output->createProgressBar($trips->count());
        $bar->start();

        foreach ($trips as $trip) {
            $trip->update(['reviews_count' => $trip->bookings_count]);
            $bar->advance();
        }

        $bar->finish();
        $this->newLine();
        $this->info("✅  Updated ratings for {$trips->count()} trips.");
        return Command::SUCCESS;
    }
}
