# Vitalis — Blood Insights

An interactive dashboard for a blood-testing service. An **admin** manages
clients and records their lab panels; **clients** log in to a dark, modern
dashboard to track results over time, compare panels (quarterly / 6-monthly /
yearly), and watch their **biological age** — which is reported directly by the
testing laboratory.

## Features

- 🔐 **Role-based login** (admin & client) with hashed passwords
- 🧑‍⚕️ **Admin console** — add clients, record a new panel (biological age +
  biomarker values straight from the lab report)
- 📊 **Trends** — every biomarker charted over time with its reference range
  shaded, and a Quarterly / 6-Monthly / Yearly period selector
- 🌀 **Biological age gauge** — lab-reported biological age vs. chronological
  age, plus a biological-age-over-time chart
- 🌌 Dark, "futuristic" UI with a lightweight animated centerpiece (no heavy 3D
  runtime)

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Database | Prisma 7 + SQLite (dev) — swap the driver adapter for Postgres in prod |
| Auth | Auth.js (NextAuth v5), Credentials provider, JWT sessions |

## Getting started

```bash
npm install
npx prisma migrate dev     # create the SQLite database
npm run seed               # demo admin + client "Anna" with ~2 years of panels
npm run dev                # http://localhost:3000
```

`.env` needs `DATABASE_URL` (defaults to `file:./dev.db`) and `AUTH_SECRET`
(generate with `openssl rand -base64 32`).

### Demo logins

| Role | Email | Password |
|---|---|---|
| Client | `anna@demo.test` | `anna1234` |
| Admin | `admin@demo.test` | `admin1234` |

## How biological age works

Biological age is **entered by the admin from the lab report** (the lab computes
it), stored per panel on `TestDate.biologicalAge`, and displayed on the gauge
and trend chart. It is informational/educational only — not medical advice.

## Project structure

```
app/
  (client)/dashboard, (client)/results   # client dashboard + trends
  (admin)/admin/...                       # client list, add client, client detail, add panel
  api/auth/[...nextauth]/route.ts         # Auth.js handler
  login/                                  # login page + action
auth.ts                                   # NextAuth config (route protection lives in layouts)
lib/        db, data, biomarkers, periods, ui
components/  DashboardView, TrendsView, BioAgeGauge, TrendChart, forms, …
prisma/      schema.prisma, seed.ts
```

Route protection is done in the `(client)` and `(admin)` layouts via server-side
`auth()` checks (avoids running bcrypt/Prisma on the edge runtime).

## Deploying to Postgres

1. Set `datasource db { provider = "postgresql" }` in `prisma/schema.prisma`.
2. Point `DATABASE_URL` at your Postgres instance.
3. Use `@prisma/adapter-pg` in `lib/db.ts` instead of `@prisma/adapter-better-sqlite3`.
4. `npx prisma migrate deploy`.

## Notes & next steps

Deferred for later iterations: CSV/PDF lab-report import, email invites &
password reset, per-biomarker insights, audit logging, and multi-business
tenancy.
