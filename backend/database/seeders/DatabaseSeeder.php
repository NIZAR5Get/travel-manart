<?php
// database/seeders/DatabaseSeeder.php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Contact;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Admin User ─────────────────────────────────────────────
        $admin = User::create([
            'name'     => 'Admin User',
            'email'    => 'admin@voyageur.com',
            'password' => Hash::make('password'),
            'role'     => 'admin',
        ]);

        // ── Regular Users ──────────────────────────────────────────
        $user = User::create([
            'name'     => 'Jane Doe',
            'email'    => 'user@voyageur.com',
            'password' => Hash::make('password'),
            'role'     => 'user',
            'phone'    => '+1-555-0100',
        ]);

        User::create([
            'name'     => 'John Smith',
            'email'    => 'john@example.com',
            'password' => Hash::make('password'),
            'role'     => 'user',
        ]);

        // ── Trips ──────────────────────────────────────────────────
        $trips = [
            [
                'title'         => 'Machu Picchu Adventure',
                'description'   => 'Trek through the ancient Inca Trail to reach the mystical citadel of Machu Picchu. Experience breathtaking mountain scenery, cloud forests, and centuries of history on this unforgettable journey through the Sacred Valley of the Incas.',
                'highlights'    => 'Guided Inca Trail trek|Machu Picchu sunrise visit|Sacred Valley tour|Traditional Peruvian cuisine|Expert local guides',
                'country'       => 'Peru',
                'city'          => 'Cusco',
                'price'         => 2499.00,
                'duration_days' => 8,
                'max_participants' => 16,
                'category'      => 'Adventure',
                'difficulty'    => 'Moderate',
                'rating'        => 4.9,
                'reviews_count' => 312,
                'is_featured'   => true,
                'image'         => 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800',
                'gallery'       => json_encode([
                    'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800',
                    'https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=800',
                ]),
                'included' => json_encode(['Professional guide', 'Accommodation', 'Breakfast & dinner', 'Train tickets', 'Entrance fees']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Lunches', 'Personal expenses']),
            ],
            [
                'title'         => 'Santorini Island Escape',
                'description'   => 'Drift through the iconic blue-domed churches and whitewashed villages of Santorini. Watch legendary sunsets from Oia, explore ancient Akrotiri, sail around the volcanic caldera, and indulge in world-class Mediterranean cuisine.',
                'highlights'    => 'Oia sunset experience|Caldera boat cruise|Wine tasting|Akrotiri ruins|Private beach access',
                'country'       => 'Greece',
                'city'          => 'Santorini',
                'price'         => 1899.00,
                'duration_days' => 6,
                'max_participants' => 20,
                'category'      => 'Beach',
                'difficulty'    => 'Easy',
                'rating'        => 4.8,
                'reviews_count' => 428,
                'is_featured'   => true,
                'image'         => 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
                'gallery'       => json_encode([
                    'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800',
                    'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800',
                ]),
                'included' => json_encode(['Boutique hotel', 'Daily breakfast', 'Caldera cruise', 'Wine tasting session', 'Airport transfers']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Dinners', 'Personal expenses']),
            ],
            [
                'title'         => 'Tokyo Cultural Immersion',
                'description'   => 'Dive deep into the captivating contrasts of Tokyo — from ancient temples and serene gardens to neon-lit districts and world-renowned cuisine. Experience tea ceremonies, cook ramen from scratch, and wander through neighborhoods that blend centuries of tradition with cutting-edge modernity.',
                'highlights'    => 'Tea ceremony experience|Tsukiji market tour|Shibuya & Shinjuku|Nikko day trip|Sushi masterclass',
                'country'       => 'Japan',
                'city'          => 'Tokyo',
                'price'         => 3299.00,
                'duration_days' => 10,
                'max_participants' => 14,
                'category'      => 'Cultural',
                'difficulty'    => 'Easy',
                'rating'        => 4.9,
                'reviews_count' => 256,
                'is_featured'   => true,
                'image'         => 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
                'gallery'       => json_encode([
                    'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800',
                    'https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?w=800',
                ]),
                'included' => json_encode(['Hotel accommodation', 'Daily breakfast', 'Train passes', 'Cooking class', 'Local guide']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Most meals', 'Personal expenses']),
            ],
            [
                'title'         => 'Serengeti Safari Odyssey',
                'description'   => 'Witness the breathtaking spectacle of the Great Migration across the endless plains of the Serengeti. Track the Big Five with expert guides, stay in luxury tented camps under star-filled African skies, and experience the raw beauty of one of the world\'s greatest ecosystems.',
                'highlights'    => 'Great Migration sightings|Big Five game drives|Luxury tented camp|Ngorongoro Crater|Hot air balloon safari',
                'country'       => 'Tanzania',
                'city'          => 'Arusha',
                'price'         => 4899.00,
                'duration_days' => 9,
                'max_participants' => 10,
                'category'      => 'Wildlife',
                'difficulty'    => 'Easy',
                'rating'        => 5.0,
                'reviews_count' => 189,
                'is_featured'   => true,
                'image'         => 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
                'gallery'       => json_encode([
                    'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800',
                    'https://images.unsplash.com/photo-1504173010664-32509107de8e?w=800',
                ]),
                'included' => json_encode(['Luxury tented camp', 'All meals', 'Game drives', 'Balloon safari', 'Airport transfers']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Visa fees', 'Gratuities']),
            ],
            [
                'title'         => 'Iceland Northern Lights',
                'description'   => 'Chase the ethereal Northern Lights across Iceland\'s otherworldly landscapes. Soak in geothermal pools, explore ice caves, cascade waterfalls, and experience the magical Golden Circle on this extraordinary winter adventure.',
                'highlights'    => 'Northern Lights hunt|Blue Lagoon|Golden Circle|Ice cave exploration|Whale watching',
                'country'       => 'Iceland',
                'city'          => 'Reykjavik',
                'price'         => 3199.00,
                'duration_days' => 7,
                'max_participants' => 16,
                'category'      => 'Adventure',
                'difficulty'    => 'Easy',
                'rating'        => 4.8,
                'reviews_count' => 341,
                'is_featured'   => true,
                'image'         => 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800',
                'gallery'       => json_encode([
                    'https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=800',
                    'https://images.unsplash.com/photo-1504870712357-65ea720bf122?w=800',
                ]),
                'included' => json_encode(['Hotel accommodation', 'Daily breakfast', 'Blue Lagoon entry', 'Northern Lights tour', 'Golden Circle tour']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Most meals', 'Personal expenses']),
            ],
            [
                'title'         => 'Amalfi Coast Drive',
                'description'   => 'Wind along the dramatic clifftop roads of the Amalfi Coast, stopping in Positano, Ravello, and the stunning town of Amalfi itself. Taste limoncello, swim in turquoise coves, visit Pompeii, and indulge in some of Italy\'s finest cuisine.',
                'highlights'    => 'Positano village|Ravello gardens|Pompeii ruins|Limoncello tasting|Private boat tour',
                'country'       => 'Italy',
                'city'          => 'Amalfi',
                'price'         => 2199.00,
                'duration_days' => 7,
                'max_participants' => 18,
                'category'      => 'Cultural',
                'difficulty'    => 'Easy',
                'rating'        => 4.7,
                'reviews_count' => 203,
                'is_featured'   => false,
                'image'         => 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
                'gallery'       => json_encode([
                    'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800',
                ]),
                'included' => json_encode(['Boutique hotel', 'Daily breakfast', 'Boat tour', 'Wine & food tasting', 'Guided tours']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Most meals', 'Personal expenses']),
            ],
            [
                'title'         => 'Bali Spiritual Journey',
                'description'   => 'Discover the soul of Bali through its sacred temples, lush rice terraces, and vibrant ceremonies. Learn traditional Balinese cooking, practice yoga overlooking the jungle, and find peace at ancient water temples.',
                'highlights'    => 'Temple ceremonies|Ubud rice terraces|Cooking class|Yoga retreat|Tanah Lot sunset',
                'country'       => 'Indonesia',
                'city'          => 'Ubud',
                'price'         => 1699.00,
                'duration_days' => 9,
                'max_participants' => 14,
                'category'      => 'Wellness',
                'difficulty'    => 'Easy',
                'rating'        => 4.8,
                'reviews_count' => 387,
                'is_featured'   => false,
                'image'         => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
                'gallery'       => json_encode([
                    'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800',
                ]),
                'included' => json_encode(['Villa accommodation', 'Daily breakfast', 'Yoga classes', 'Cooking class', 'Temple tours']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Most meals', 'Personal expenses']),
            ],
            [
                'title'         => 'Patagonia Wilderness Trek',
                'description'   => 'Trek through the dramatic landscapes of Torres del Paine, where granite spires pierce the sky and glaciers calve into turquoise lakes. Experience the raw, untouched wilderness at the end of the world on this challenging Patagonian expedition.',
                'highlights'    => 'Torres del Paine W Trek|Grey Glacier|Perito Moreno|Wildlife spotting|Estancia experience',
                'country'       => 'Chile',
                'city'          => 'Puerto Natales',
                'price'         => 3799.00,
                'duration_days' => 11,
                'max_participants' => 12,
                'category'      => 'Adventure',
                'difficulty'    => 'Hard',
                'rating'        => 4.9,
                'reviews_count' => 145,
                'is_featured'   => false,
                'image'         => 'https://images.unsplash.com/photo-1519113464394-f231aee34bec?w=800',
                'gallery'       => json_encode([]),
                'included' => json_encode(['Hostel & refugio accommodation', 'All meals during trek', 'Park entrance fees', 'Expert guide', 'Equipment rental']),
                'excluded' => json_encode(['International flights', 'Travel insurance', 'Pre-trek accommodation', 'Personal expenses']),
            ],
        ];

        $createdTrips = [];
        foreach ($trips as $tripData) {
            $trip = Trip::create(array_merge($tripData, [
                'slug' => Str::slug($tripData['title']) . '-' . Str::random(5),
            ]));
            $createdTrips[] = $trip;
        }

        // ── Sample Bookings ────────────────────────────────────────
        Booking::create([
            'user_id'      => $user->id,
            'trip_id'      => $createdTrips[0]->id,
            'booking_date' => now()->addMonths(2),
            'participants' => 2,
            'total_price'  => $createdTrips[0]->price * 2,
            'status'       => 'confirmed',
        ]);

        Booking::create([
            'user_id'      => $user->id,
            'trip_id'      => $createdTrips[1]->id,
            'booking_date' => now()->addMonths(3),
            'participants' => 1,
            'total_price'  => $createdTrips[1]->price,
            'status'       => 'pending',
        ]);

        // ── Sample Favorites ───────────────────────────────────────
        $user->favorites()->attach([$createdTrips[2]->id, $createdTrips[3]->id]);

        // ── Sample Contacts ────────────────────────────────────────
        Contact::create([
            'name'    => 'Maria Garcia',
            'email'   => 'maria@example.com',
            'subject' => 'Custom Tour Request',
            'message' => 'I would like to inquire about a custom tour to South America for a group of 10.',
        ]);
    }
}
