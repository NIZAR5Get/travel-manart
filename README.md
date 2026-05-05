# 🌍 Voyageur — Travel Agency Platform

A full-stack travel agency web application built with **React** + **Laravel** + **MySQL**.

---

## 📁 Project Structure

```
voyageur/
├── frontend/          # React Application
│   ├── src/
│   │   ├── api/           # Axios instances & API calls
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # React Context (Auth, Cart)
│   │   ├── pages/         # Route-level page components
│   │   ├── hooks/         # Custom React hooks
│   │   └── utils/         # Helpers & constants
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
│
└── backend/           # Laravel Application
    ├── app/
    │   ├── Http/
    │   │   ├── Controllers/Api/
    │   │   └── Middleware/
    │   └── Models/
    ├── database/
    │   ├── migrations/
    │   └── seeders/
    ├── routes/
    │   └── api.php
    └── .env.example
```

---

## 🗄️ Database Schema

### `users`
| Column | Type | Notes |
|---|---|---|
| id | bigint PK | Auto-increment |
| name | varchar(191) | |
| email | varchar(191) | Unique |
| password | varchar(191) | Hashed |
| role | enum('user','admin') | Default: user |
| avatar | varchar(191) | Nullable |
| phone | varchar(20) | Nullable |
| created_at / updated_at | timestamps | |

### `trips`
| Column | Type | Notes |
|---|---|---|
| id | bigint PK | |
| title | varchar(191) | |
| slug | varchar(191) | Unique |
| description | text | |
| country | varchar(100) | |
| city | varchar(100) | |
| price | decimal(10,2) | |
| duration_days | int | |
| max_participants | int | |
| image | varchar(191) | Main image |
| gallery | json | Array of image URLs |
| category | varchar(100) | Adventure/Beach/Cultural etc. |
| rating | decimal(3,2) | Default: 0 |
| is_featured | boolean | Default: false |
| is_active | boolean | Default: true |
| created_at / updated_at | timestamps | |

### `bookings`
| Column | Type | Notes |
|---|---|---|
| id | bigint PK | |
| user_id | FK → users.id | |
| trip_id | FK → trips.id | |
| booking_date | date | |
| participants | int | |
| total_price | decimal(10,2) | |
| status | enum('pending','confirmed','cancelled','completed') | |
| notes | text | Nullable |
| created_at / updated_at | timestamps | |

### `favorites`
| Column | Type | Notes |
|---|---|---|
| id | bigint PK | |
| user_id | FK → users.id | |
| trip_id | FK → trips.id | |
| created_at / updated_at | timestamps | |
| UNIQUE(user_id, trip_id) | | Pivot constraint |

### `contacts`
| Column | Type | Notes |
|---|---|---|
| id | bigint PK | |
| name | varchar(191) | |
| email | varchar(191) | |
| subject | varchar(191) | |
| message | text | |
| is_read | boolean | Default: false |
| created_at / updated_at | timestamps | |

### Relationships
- **User** has many **Bookings** (One-to-Many)
- **Trip** has many **Bookings** (One-to-Many)
- **User** belongsToMany **Trip** via **favorites** (Many-to-Many)

---

## ⚙️ Backend Setup (Laravel)

### 1. Requirements
- PHP >= 8.2
- Composer
- MySQL 8.0+

### 2. Install
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

### 3. Configure `.env`
```env
DB_DATABASE=voyageur
DB_USERNAME=root
DB_PASSWORD=your_password

SANCTUM_STATEFUL_DOMAINS=localhost:3000
FRONTEND_URL=http://localhost:3000
```

### 4. Run Migrations & Seed
```bash
php artisan migrate
php artisan db:seed
```

### 5. Storage Link (for image uploads)
```bash
php artisan storage:link
```

### 6. Start Server
```bash
php artisan serve --port=8000
```

---

## 🎨 Frontend Setup (React)

### 1. Requirements
- Node.js >= 18
- npm or yarn

### 2. Install
```bash
cd frontend
npm install
```

### 3. Configure `.env`
```env
VITE_API_URL=http://localhost:8000/api
VITE_STORAGE_URL=http://localhost:8000/storage
```

### 4. Start Dev Server
```bash
npm run dev
```
Runs at: **http://localhost:3000**

---

## 🔑 Demo Credentials

### Admin
- Email: `admin@voyageur.com`
- Password: `password`

### User
- Email: `user@voyageur.com`
- Password: `password`

---

## 🚀 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Current user |

### Trips
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/trips | List all trips |
| GET | /api/trips/{slug} | Single trip |
| POST | /api/admin/trips | Create trip (admin) |
| PUT | /api/admin/trips/{id} | Update trip (admin) |
| DELETE | /api/admin/trips/{id} | Delete trip (admin) |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/bookings | User's bookings |
| POST | /api/bookings | Create booking |
| GET | /api/admin/bookings | All bookings (admin) |
| PATCH | /api/admin/bookings/{id}/status | Update status (admin) |

### Favorites
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/favorites | User's favorites |
| POST | /api/favorites/{tripId} | Toggle favorite |

### Admin Stats
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/admin/stats | Dashboard statistics |
| GET | /api/admin/users | All users |

---

## 🖼️ Image Suggestions

Use these free sources for trip images:
- **Unsplash**: https://unsplash.com/s/photos/travel
- **Pexels**: https://pexels.com/search/travel/
- Seeders use Unsplash URLs automatically

---

## 🎨 UI Inspiration

- **Color Palette**: Deep navy (#0A1628) + warm amber (#F59E0B) + soft cream (#FFFBF5)
- **Typography**: Playfair Display (headings) + DM Sans (body)
- **Style**: Luxury editorial travel magazine meets modern SaaS
- **Animations**: Page transitions, card hovers, parallax hero

---

## 🧪 Tech Stack Summary

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TailwindCSS, Framer Motion |
| State | Context API + useReducer |
| HTTP | Axios with interceptors |
| Backend | Laravel 11, Sanctum Auth |
| Database | MySQL 8 |
| Storage | Laravel Storage (local/S3-ready) |
| Auth | Laravel Sanctum (token-based) |
