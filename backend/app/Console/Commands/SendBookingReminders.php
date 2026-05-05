<?php
// app/Console/Commands/SendBookingReminders.php

namespace App\Console\Commands;

use App\Models\Booking;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class SendBookingReminders extends Command
{
    protected $signature   = 'bookings:send-reminders {--days=3 : Days before departure to send reminder}';
    protected $description = 'Send reminder notifications to users with upcoming bookings';

    public function handle(): int
    {
        $days = (int) $this->option('days');

        $bookings = Booking::with(['user', 'trip'])
            ->where('status', 'confirmed')
            ->whereDate('booking_date', now()->addDays($days)->toDateString())
            ->get()
        ;

        if ($bookings->isEmpty()) {
            $this->info("No bookings found departing in {$days} days.");
            return Command::SUCCESS;
        }

        $this->info("Found {$bookings->count()} upcoming booking(s). Sending reminders...");

        $sent = 0;
        foreach ($bookings as $booking) {
            try {
                // Here you would dispatch a Mail / Notification
                // Mail::to($booking->user->email)->send(new BookingReminderMail($booking));

                Log::info('Booking reminder sent', [
                    'booking_id'   => $booking->id,
                    'reference'    => $booking->booking_reference,
                    'user_email'   => $booking->user->email,
                    'trip'         => $booking->trip->title,
                    'departs'      => $booking->booking_date->toDateString(),
                ]);
                $sent++;
            } catch (\Throwable $e) {
                Log::error('Failed to send reminder', [
                    'booking_id' => $booking->id,
                    'error'      => $e->getMessage(),
                ]);
            }
        }

        $this->info("✅  Sent {$sent} reminder(s).");
        return Command::SUCCESS;
    }
}
