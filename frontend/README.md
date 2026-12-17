# Campus PC Registration & Exit Verification System — React Frontend

A React + TypeScript web application for university campus physical asset registration, QR code verification, owner directory management, incident logging, and executive reporting.

---

## Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18.0.0 or later
- **npm**

### 2. Installation & Configuration
```bash
cd frontend
cp .env.example .env
npm install
```

Set `VITE_API_BASE_URL` in `frontend/.env` to point at your running Django backend (defaults to `http://127.0.0.1:8000/api`).

### 3. Development Server
```bash
npm run dev
```
The application launches at `http://localhost:3000`.

### 4. Production Build
```bash
npm run build
npm run preview
```

---

## Implemented Roles & Access

- **Super Admin (`SUPER_ADMIN`)**: Full access to all workspace screens plus the **User Management** console (`/settings/users`) for creating, activating, and disabling Administrator accounts.
- **Admin (`ADMIN`)**: Access to Dashboard, Assets, Owners, Verification Terminal, Verification History, Incidents, Reports, Settings, and Profile.

---

## Architecture & Directory Structure

```text
src/
├── api/                 # Axios HTTP client with auth token and uniform error handling
├── components/          # Reusable UI components
│   ├── common/          # AuthenticatedImage, ConfirmDialog, EmptyState, Skeleton, StatusBadge, Toast
│   └── layout/          # AppShell, NavigationRail, TopSecurityBar, CommandPalette, NotificationDrawer
├── constants/           # Default officer/settings configuration and asset status helpers
├── context/             # SecurityContext (auth session, theme, notifications polling, alerts, toasts)
├── pages/               # Application screens
│   ├── auth/            # Sign-in page (/login)
│   ├── dashboard/       # Overview metrics and recent verifications (/dashboard)
│   ├── assets/          # Asset list, detail + QR download, and registration (/assets, /assets/new, /assets/:id)
│   ├── owners/          # Owner directory and profile (/owners, /owners/:id)
│   ├── verification/    # QR scanner & code verification terminal and history (/verification, /verification/history)
│   ├── incidents/       # Security incident tracking (/incidents)
│   ├── reports/         # Campus KPI snapshot and CSV/PDF exports (/reports)
│   ├── profile/         # Personal info, role permissions, and avatar upload (/profile)
│   └── settings/        # Account, password change, notification preferences, and Super Admin user management (/settings)
├── routes/              # Protected React Router v6 configuration
├── services/            # REST API service layer consuming Django endpoints
├── styles/              # Design tokens and layout styles (theme.css, index.css)
├── types/               # TypeScript domain interfaces
└── utils/               # Zod schemas and QR asset-code parser
```

---

## Django Backend Integration

All API calls are isolated in `src/services/` and routed through `src/api/client.ts`:

- `authService.ts` -> `/api/auth/login/`, `/api/auth/me/`, `/api/auth/change-password/`
- `adminUserService.ts` -> `/api/users/` (Super Admin only)
- `assetService.ts` -> `/api/assets/`
- `ownerService.ts` -> `/api/owners/`
- `verificationService.ts` -> `/api/verification/verify/`, `/api/verification/history/`, `/api/exit-passes/`
- `incidentService.ts` -> `/api/incidents/`
- `reportService.ts` -> `/api/reports/overview/`, `/api/reports/export/<format>/`
- `profileService.ts` -> `/api/profile/`
- `settingsService.ts` -> `/api/settings/`
- `notificationService.ts` -> `/api/notifications/`
- `lookupService.ts` -> `/api/lookups/`

---

## Key Features

- **Light & Dark Themes**: Instant theme toggle synced to user settings.
- **Keyboard Shortcuts**: `Ctrl + K` / `Cmd + K` opens the Command Search Palette; `Esc` closes open drawers and modals.
- **QR & Serial Verification**: Supports camera QR scanning (`html5-qrcode`) and manual asset code / serial lookup.
- **Role-Tailored Notifications**: The notification drawer displays role-specific updates tailored to Super Admin or Admin responsibilities, polled every 10 seconds while signed in.
