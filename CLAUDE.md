# 9to5 Gym Website — Claude Code Guide

## What This Project Is
A full-stack website for **9to5 Gym** — a Mumbai fitness brand. Members can browse plans, register, manage memberships. Admins manage members and view stats.

## Project Layout
| Folder | Purpose | Stack |
|--------|---------|-------|
| `backend/` | REST API server | Node.js + TypeScript + Express + Prisma + PostgreSQL |
| `frontend/` | Web UI | React 18 + TypeScript + Vite + Tailwind CSS |
| `docs/` | Tracking docs (status, sprint, log) | Markdown |

## Key Docs
- [Architecture](./docs/ARCHITECTURE.md) — API design, data model, auth flow
- [Module Status](./docs/MODULE_STATUS.md) — per-module progress
- [Current Sprint](./docs/CURRENT_SPRINT.md) — active tasks
- [Daily Log](./docs/DAILY_LOG.md) — session work log

## Running the Project

### Backend
```bash
cd backend
cp .env.example .env     # fill in your DB URL
npm install
npm run db:generate      # generate Prisma client
npm run db:migrate       # run migrations
npm run db:seed          # seed plans + admin user
npm run dev              # starts on :5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev              # starts on :5173 (proxies /api → :5000)
```

## API Base URL
`http://localhost:5000/api`

### Key Endpoints
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /auth/register | — | Register member |
| POST | /auth/login | — | Login |
| POST | /auth/refresh | — | Refresh JWT |
| GET | /memberships/plans | — | List plans (public) |
| GET | /memberships/my | JWT | My membership |
| POST | /memberships/subscribe | JWT | Subscribe to plan |
| POST | /contact | — | Send contact message |
| GET | /admin/stats | JWT+ADMIN | Dashboard stats |
| GET | /admin/members | JWT+ADMIN | All members |

## Auth
- JWT access token (1h) stored in `localStorage`
- Refresh token (7d) also in `localStorage`
- Axios interceptor auto-refreshes on 401

## Branching Convention
```
feature/backend-<feature>    e.g. feature/backend-email-notifications
feature/frontend-<feature>   e.g. feature/frontend-booking-flow
bugfix/<scope>-<desc>
```

## Working Conventions
- `docs/` tracking files updated each session
- Status: 🟢 active | 🟡 ready-for-review | 🔵 stable | 🔴 pending | ⚫ blocked
- Hooks auto-load docs on session start
- Date format: YYYY-MM-DD

---
*Last updated: 2026-06-15*
