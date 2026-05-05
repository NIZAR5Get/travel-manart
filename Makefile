# Makefile — shortcut commands for Voyageur development
# Usage: make <command>

.PHONY: help install migrate seed serve dev test reset docker-up docker-down

# ── Help ──────────────────────────────────────────────────────
help:
	@echo ""
	@echo "  Voyageur — Available Commands"
	@echo "  ─────────────────────────────"
	@echo "  make install      Install all dependencies (backend + frontend)"
	@echo "  make migrate      Run Laravel database migrations"
	@echo "  make seed         Seed the database with sample data"
	@echo "  make reset        Drop all tables, re-migrate, and re-seed"
	@echo "  make serve        Start Laravel dev server on :8000"
	@echo "  make dev          Start React dev server on :3000"
	@echo "  make test         Run PHPUnit test suite"
	@echo "  make docker-up    Start all services via Docker Compose"
	@echo "  make docker-down  Stop Docker Compose services"
	@echo ""

# ── Setup ─────────────────────────────────────────────────────
install:
	cd backend  && composer install
	cd frontend && npm install
	@echo "✅  Dependencies installed."

# ── Database ──────────────────────────────────────────────────
migrate:
	cd backend && php artisan migrate

seed:
	cd backend && php artisan db:seed

reset:
	cd backend && php artisan migrate:fresh --seed
	@echo "✅  Database reset and seeded."

# ── Dev servers ───────────────────────────────────────────────
serve:
	cd backend && php artisan serve --port=8000

dev:
	cd frontend && npm run dev

# ── Tests ─────────────────────────────────────────────────────
test:
	cd backend && php artisan test

test-filter:
	cd backend && php artisan test --filter=$(filter)

# ── Storage ───────────────────────────────────────────────────
link:
	cd backend && php artisan storage:link

# ── Cache ─────────────────────────────────────────────────────
cache-clear:
	cd backend && php artisan config:clear && php artisan cache:clear && php artisan route:clear

# ── Docker ───────────────────────────────────────────────────
docker-up:
	docker compose up -d
	@echo "✅  All services started."
	@echo "   Frontend  → http://localhost:3000"
	@echo "   Backend   → http://localhost:8000"
	@echo "   phpMyAdmin → http://localhost:8080"

docker-down:
	docker compose down

docker-reset:
	docker compose down -v
	docker compose up -d
	@sleep 5
	docker compose exec backend php artisan migrate --seed
	@echo "✅  Docker stack reset and seeded."

# ── Build for production ──────────────────────────────────────
build-frontend:
	cd frontend && npm run build
	@echo "✅  Frontend built to frontend/dist/"
