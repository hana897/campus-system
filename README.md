# Campus PC Registration & Exit Verification System

A full-stack campus property registration, QR verification, and gate exit tracking system built with a Django REST API (`backend/`) and a React + TypeScript frontend (`frontend/`).

---

## Implemented Roles

Only two user roles are implemented in the system:

- **Super Admin (`SUPER_ADMIN`)**: Full system access, including creating, activating, and disabling Administrator accounts, asset/owner management, checkpoint verification, reports, and supervisory audit notifications.
- **Admin (`ADMIN`)**: Operational access to register and manage campus assets and owners, verify assets at gates, issue exit passes, log incidents, view/export reports, and manage personal profile and notification preferences.

## Role-Differentiated Notifications

In-app notifications are generated per recipient based on role rather than broadcasting identical messages to all users:

- **Super Admin** receives governance, supervisory audit, and escalation notifications (e.g., administrator account changes, registry audits, security escalations to `/reports`, `/settings/users`, and `/incidents`).
- **Admin** receives operational and checkpoint notifications (e.g., new assets ready for verification, gate alerts for stolen/lost items, exit passes issued, and team updates with operational routes).

---

## Project Structure

- `backend/` — Django & SQLAlchemy REST API, authentication tokens, QR code generation, CSV/PDF reporting, and role-based notifications. See [backend/README.md](backend/README.md).
- `frontend/` — React + Vite + TypeScript web application. See [frontend/README.md](frontend/README.md).

## Quick Start

1. **Backend (`backend/`)**:
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   USE_SQLITE=1 python manage.py migrate
   USE_SQLITE=1 python manage.py bootstrap_super_admin
   USE_SQLITE=1 python manage.py runserver
   ```
   For PostgreSQL setup, see [backend/README.md](backend/README.md).

2. **Frontend (`frontend/`)**:
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
   Open `http://localhost:3000`.
