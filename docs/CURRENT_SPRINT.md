# Current Sprint

**Sprint**: Sprint 1 — Foundation
**Duration**: 2026-06-15 onwards
**Goal**: Get backend + frontend running locally, connect DB, initial deploy

---

## Sprint Goals
- [x] Backend: full API scaffold (auth, memberships, contact, admin)
- [x] Frontend: all pages scaffold (home, login, register, dashboard)
- [ ] Connect PostgreSQL + run Prisma migrations
- [ ] Seed database (plans, admin user)
- [ ] Verify all API endpoints with a REST client
- [ ] `npm install` + `npm run dev` working on both sides
- [ ] Push initial code to GitHub main branch
- [ ] Set up GitHub repo with branch protection rules

---

## Upcoming (Sprint 2)
- [ ] Email notifications (Nodemailer or Resend)
- [ ] Razorpay payment integration for membership subscriptions
- [ ] Class booking system (backend + frontend)
- [ ] Profile photo upload (Cloudinary or S3)
- [ ] Mobile responsive polish
- [ ] Deploy backend to Railway / Render
- [ ] Deploy frontend to Vercel

---

## Blockers
- Need PostgreSQL running locally to test backend

## Notes
- Admin login: `admin@9to5gym.in` / `Admin@9to5` (after seeding)
- Frontend dev server proxies `/api` → `http://localhost:5000`
- Pricing section uses static fallback data when backend is offline
