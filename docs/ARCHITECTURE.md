# Architecture — 9to5 Gym Website

**Last Updated**: 2026-06-15

## System Overview

```
Browser
  │
  ├── Frontend (React + Vite)   :5173
  │     └── /api  ─────────────────────┐
  │                                    │  Vite proxy
  └── Backend (Express)         :5000 ◄┘
        ├── PostgreSQL (Prisma)
        └── JWT auth
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript, Vite, Tailwind CSS, React Router v6, Axios |
| Backend | Node.js + TypeScript, Express, Prisma ORM |
| Database | PostgreSQL 13+ |
| Auth | JWT (access 1h + refresh 7d), bcrypt |
| Validation | express-validator |
| Security | helmet, cors, express-rate-limit |

## Data Model

```
User
  id          cuid
  email       unique
  password    bcrypt hashed
  name
  phone       optional
  role        MEMBER | ADMIN
  membership  → Membership (1:1)

Plan
  id
  name        Starter | Pro | Elite
  price       INR
  durationDays
  features    JSON array of strings
  isActive

Membership
  id
  userId      → User (unique)
  planId      → Plan
  status      ACTIVE | EXPIRED | CANCELLED
  startDate
  endDate

ContactMessage
  id
  name, email, subject, message
  userId      optional → User
```

## API Design

### Response format
```json
{ "success": true, "data": {...}, "timestamp": "ISO" }
{ "success": false, "error": { "code": "SLUG", "message": "..." }, "timestamp": "ISO" }
```

### Auth flow
```
Register → POST /api/auth/register → {user, accessToken, refreshToken}
Login    → POST /api/auth/login    → {user, accessToken, refreshToken}
Refresh  → POST /api/auth/refresh  → {accessToken, refreshToken}

Tokens stored in localStorage.
Axios interceptor retries on 401 with refresh token.
```

## Security
- Passwords hashed with bcrypt (12 rounds)
- JWT signed with secret (HS256)
- Rate limiting: 100 req/15min global, 20 req/15min on auth
- Helmet sets security headers
- CORS allows only FRONTEND_URL
- Input validation on all mutation endpoints

## Deployment Plan (Sprint 2+)
- Backend → Railway or Render (free tier)
- Frontend → Vercel
- DB → Supabase (managed PostgreSQL) or Railway Postgres
- Env vars managed via platform dashboards
