# Campus PC Registration & Exit Verification System — Django Backend & REST API

Pure Python & Django REST API backend for the Campus PC Registration & Exit Verification System.

---

## Implemented Roles

- **`SUPER_ADMIN` (Super Admin)**: Manages Administrator accounts (`/api/users/`), accesses all asset/owner/verification/report endpoints, and receives supervisory audit and escalation notifications.
- **`ADMIN` (Administrator)**: Registers and manages assets and owners, verifies assets at gates, issues exit passes, logs incidents, views/exports reports, and receives operational checkpoint notifications.

---

## Requirements & Setup

1. **Python Environment & Database**:
   Copy `backend/.env.example` to `backend/.env` and configure PostgreSQL, or set `USE_SQLITE=1` for local SQLite development. Create a virtual environment inside `backend/` and install dependencies:
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate   # On Windows PowerShell: .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

2. **Database Migrations & Initial Super Admin**:
   ```bash
   cd backend
   python manage.py migrate
   python manage.py bootstrap_super_admin
   ```
   Use `USE_SQLITE=1` before commands when running locally without PostgreSQL.

3. **Run Development Server**:
   ```bash
   cd backend
   python manage.py runserver
   ```
   The backend root (`http://127.0.0.1:8000/`) returns a JSON status response; the Django login page is available at `http://127.0.0.1:8000/login/`.

---

## REST API Routes

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/login/` | Token authentication for Super Admin and Admin accounts |
| `GET` | `/api/auth/me/` | Current signed-in user profile |
| `POST` | `/api/auth/change-password/` | Change current user password and rotate API tokens |
| `PATCH`, `POST` | `/api/profile/` | Update profile fields and avatar image |
| `GET`, `POST` | `/api/users/` | List and create Administrator accounts (Super Admin only) |
| `PATCH`, `DELETE` | `/api/users/<id>/` | Activate, deactivate, or disable an Administrator account (Super Admin only) |
| `GET`, `POST` | `/api/assets/` | List, filter, and register physical assets |
| `GET`, `PATCH`, `PUT` | `/api/assets/<code_or_serial>/` | Asset details and status/owner updates |
| `GET`, `POST` | `/api/owners/` | People directory and owner creation with optional `photo` and `document` uploads |
| `GET`, `PATCH` | `/api/owners/<id>/` | Owner profile and updates |
| `POST` | `/api/verification/verify/` | Gate asset/serial lookup and audit logging |
| `GET` | `/api/verification/history/` | Checkpoint verification logs |
| `POST` | `/api/exit-passes/` | Digital exit pass issuance |
| `GET`, `POST` | `/api/incidents/` | List and report security incidents |
| `PATCH`, `PUT` | `/api/incidents/<id>/` | Update incident status, severity, or investigator |
| `GET` | `/api/reports/overview/` | Security KPI dashboard metrics and inventory snapshot |
| `GET` | `/api/reports/export/<csv\|pdf>/` | Download full asset inventory and verification logs as CSV or PDF |
| `GET`, `PUT`, `PATCH` | `/api/settings/` | Per-user terminal and notification preferences |
| `GET`, `POST` | `/api/notifications/` | Current user's role-tailored notifications |
| `PATCH` | `/api/notifications/<id>/` | Mark a notification as read |
| `GET` | `/api/gates/`, `/api/lookups/` | Active gates, categories, and departments |
| `GET` | `/api/files/<id>/` | Authenticated access to database-stored profile and owner images |

CORS is enabled via `django-cors-headers` so the React frontend can communicate cleanly with the API (including on error responses).

## Role-Differentiated Notifications

System events (administrator provisioning/status changes, asset registration and status changes, owner creation, exit pass issuance, and incident reports) dispatch tailored notifications per role:
- **`SUPER_ADMIN`** receives supervisory, audit, and governance notifications with links to `/settings/users`, `/reports`, and `/verification/history`.
- **`ADMIN`** receives operational checkpoint and asset-readiness alerts with links to `/assets/<code_or_serial>`, `/verification`, `/incidents`, and `/dashboard`.

Signed-in clients poll `/api/notifications/` every 10 seconds.

The Reports page and its PDF/CSV exports are generated directly from current database records; successful-check percentages are computed from today's verification logs.
