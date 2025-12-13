# BudgetBox – Offline-First Personal Budgeting App

BudgetBox is an offline-first personal budgeting web app that lets users track monthly income and expenses, auto-save every keystroke locally, and safely sync to a backend when the network is available.

---

## Badges

![Status](https://img.shields.io/badge/status-in%20development-blue)
![Frontend](https://img.shields.io/badge/frontend-Next.js%2015-black)
![Backend](https://img.shields.io/badge/backend-Express.js-green)
![Database](https://img.shields.io/badge/database-PostgreSQL-blue)
![State%20Management](https://img.shields.io/badge/state-Zustand-orange)
![Local%20DB](https://img.shields.io/badge/local%20DB-IndexedDB%20(LocalForage)-lightgrey)
![Language](https://img.shields.io/badge/language-TypeScript%20(frontend)-blueviolet)
![License](https://img.shields.io/badge/license-Private-lightgrey)

---

## Features

- Add and edit a single monthly budget across Income, Monthly Bills, Food, Transport, Subscriptions, and Miscellaneous.
- Auto-save every keystroke to IndexedDB so users never lose data.
- Offline-first UX with an online/offline status indicator.
- Analytics dashboard with burn rate ($\text{expenses}/\text{income}$), savings potential, trend-based month-end prediction, and category pie chart.
- Simple rule-based suggestions and anomaly warnings for overspending and negative savings.
- Manual Sync button with clear statuses: Local Only, Sync Pending, Synced.

---

## Architecture Overview

Mono-repo with separate frontend and backend folders:

- `frontend` – Next.js 15 (App Router) + React 18 + TypeScript.
- `backend` – Node.js Express server exposing REST endpoints for sync.
- Local-first data design: Zustand in-memory store, IndexedDB persistence via LocalForage, optional service worker/PWA for caching.
- Server-side persistence in PostgreSQL for long-term storage and cross-device access.

The architecture diagram should live at `./docs/architecture.png` showing: Browser UI ⇄ Zustand store ⇄ IndexedDB, and Browser ⇄ Express API ⇄ PostgreSQL.

---

## Tech Stack

### Frontend

- Next.js 15 (App Router), React 18, TypeScript.
- State: Zustand with a custom IndexedDB persistence layer (LocalForage).
- Styling: TailwindCSS.
- Charts: Recharts (or Chart.js with React wrapper).
- Offline/PWA: Service worker and manifest (optional).

### Backend

- Node.js + Express.
- REST endpoints: `POST /budget/sync` (push budget, return timestamp) and `GET /budget/latest` (fetch latest server copy).
- Database: PostgreSQL.
- Config and validation: dotenv for env vars, Zod for request validation.

---

## Getting Started (Local Development)

### Prerequisites

- Node.js (LTS) and npm.
- PostgreSQL instance (local or cloud: Railway, Render, Supabase, etc.).

### 1) Clone and install

```bash
git clone <your-repo-url> budgetbox
cd budgetbox
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at http://localhost:3000.

### 3) Backend

```bash
cd ../backend
npm install
npm start
```

The backend runs at http://localhost:4000 (or your configured `PORT`).

---

## Environment Configuration

Create a `.env` file in `backend/`:

```env
PORT=4000
DATABASE_URL=postgresql://user:password@host:port/dbname
```

Create a `.env.local` file in `frontend`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

---

## Local-First and Offline Mode

- Local DB: IndexedDB via LocalForage.
- Auto-save: Every keystroke updates Zustand and persists to IndexedDB with a short debounce.
- Offline behavior: App stays fully usable; offline indicator shows connectivity status.

How to test offline mode locally:

1. Open the app in the browser.
2. Enter budget values.
3. Toggle browser devtools to Offline or disable network.
4. Refresh and confirm your data remains and is editable.

---

## Sync Logic

- Local Only: Data exists only in IndexedDB and has never been synced.
- Sync Pending: Local edits are waiting to push (e.g., network down).
- Synced: Local and server copies align by timestamp/version.

Workflow:

1. User edits budget; data lives in Zustand and IndexedDB.
2. When online, clicking Sync sends the budget to `POST /budget/sync`.
3. Backend stores the budget in PostgreSQL and returns `syncedAt`.
4. Frontend marks status as Synced and can refresh from `GET /budget/latest`.

---

## Rule-Based Suggestions

Examples:

- If food > 40% of income, suggest trimming food spend.
- If subscriptions > 30% of income, suggest cancelling unused subs.
- If savings < 0, warn that expenses exceed income.

---

## Demo and Test Credentials

Deployed links (update after deployment):

- Frontend (Vercel): `<your-vercel-url>`
- Backend (Railway/Render/Supabase/Fly.io): `<your-backend-url>`

Demo login (seed user):

- Email: `hire-me@anshumat.org`
- Password: `HireMe@2025!`

---

## Screenshots and GIFs

Place assets under `./docs/` and embed here:

- Budget form with auto-save.
- Dashboard with charts/analytics.
- Offline usage and sync status changes.

---

## Assignment Notes

Focus areas:

- Local-first design and offline experience.
- Correct sync logic between IndexedDB and PostgreSQL.
- Clear UI/UX for offline/online/sync states.
