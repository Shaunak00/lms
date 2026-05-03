# AI Learning Platform (LMS)

A simple production-style monorepo for a role-based AI learning platform.

- Frontend: Next.js App Router in `apps/web`
- Backend: Express + Prisma API in `apps/api`
- Database: PostgreSQL (Supabase by default) via Prisma

## Quick Start

1) Install dependencies

```bash
cd C:\\Users\\shaun\\proj
npm install
```

2) Set environment variables using the examples

```bash
copy apps\\api\\.env.example apps\\api\\.env
copy apps\\web\\.env.local.example apps\\web\\.env.local
```

3) Fill credentials in `apps/api/.env` and `apps\\web\\.env.local`

- `DATABASE_URL` and `DIRECT_URL` from Supabase
- `SUPABASE_URL` and keys if you want Supabase helpers on the frontend

4) Push schema and seed data

```bash
npm run db:push
npm run db:seed
```

5) Start both apps

```bash
npm run dev
```

Then open:

- Frontend: `http://localhost:3000`
- Backend health check: `http://localhost:4000/health`

## Demo Accounts (after seed)

- `admin@ascentai.dev` / `Password123!`
- `trainer@ascentai.dev` / `Password123!`
- `coordinator@ascentai.dev` / `Password123!`
- `student@ascentai.dev` / `Password123!`

## Useful Commands

- `npm run dev` - runs API and web app together
- `npm run dev:api` - runs backend only
- `npm run dev:web` - runs frontend only
- `npm run db:push` - sync Prisma schema to database
- `npm run db:seed` - insert demo data
- `npm run build` - builds both apps
- `npm run typecheck:api` - backend type check
- `npm run typecheck:web` - frontend type check
- `npm run smoke:api` - quick backend smoke test script

## Full Documentation

- [Docs Index](./docs/README.md)
- [General Setup](./docs/general.md)
- [Backend Guide](./docs/backend.md)
- [Frontend Guide](./docs/frontend.md)
- [Database Guide](./docs/database.md)
- [Troubleshooting Guide](./docs/troubleshooting.md)

## Notes

This project uses cookie-based auth and role checks on the backend. Use this repo for local development and experimentation before moving to production secrets and CI/CD hardening.
