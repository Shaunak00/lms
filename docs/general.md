# General Guide

This guide explains how to get the project running from scratch.

## What you are running

- `apps/api` is the backend API server.
- `apps/web` is the frontend website.
- Shared package scripts live at the root `package.json`.
- Documentation for each area is split into separate files:
  - Frontend: [frontend.md](./frontend.md)
  - Backend: [backend.md](./backend.md)
  - Database: [database.md](./database.md)

## Prerequisites

- Node.js installed
- npm installed
- A Supabase project (recommended) or another PostgreSQL database
- Git (optional, only for cloning and pushing changes)

## Initial setup

1) Open a terminal in `C:\\Users\\shaun\\proj`.
2) Install dependencies.

```bash
npm install
```

3) Copy sample environment files.

```bash
copy apps\\api\\.env.example apps\\api\\.env
copy apps\\web\\.env.local.example apps\\web\\.env.local
```

4) Fill in required values in `.env` files.

- In `apps/api/.env`:
  - `DATABASE_URL`
  - `DIRECT_URL`
  - `PORT` if you want a different API port
  - `CLIENT_URL` or `CLIENT_URLS` for CORS in production
  - `SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
- In `apps/web/.env.local`:
  - `NEXT_PUBLIC_API_URL`
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

5) Push schema and seed data.

```bash
npm run db:push
npm run db:seed
```

6) Start both services.

```bash
npm run dev
```

7) Open the app in your browser.

- Homepage: `http://localhost:3000`
- API health endpoint: `http://localhost:4000/health`

## Common flow

- Frontend is the web app users interact with.
- Backend handles login, auth, courses, enrollment, and all database operations.
- Database is hosted through Prisma + PostgreSQL.

## Demo login accounts

After seeding, use these credentials:

- `admin@ascentai.dev` / `Password123!`
- `trainer@ascentai.dev` / `Password123!`
- `coordinator@ascentai.dev` / `Password123!`
- `student@ascentai.dev` / `Password123!`

## Daily commands

- `npm run dev`: run backend and frontend together.
- `npm run dev:api`: run API only.
- `npm run dev:web`: run frontend only.
- `npm run build`: build both apps.
- `npm run typecheck:api`: typecheck backend.
- `npm run typecheck:web`: typecheck frontend.
- `npm run smoke:api`: quick API smoke test.

## Why this structure

- `apps/web` and `apps/api` are separated so frontend and backend can be worked on independently.
- `apps/api/prisma` keeps schema, migration strategy, and seed data close together.
- Environment files are split so frontend secrets stay front-end-safe versus server-only secrets.

## If something does not work

Start with this checklist:

1) Make sure `npm install` was run successfully.
2) Check both `.env` files for missing values.
3) Confirm database credentials are correct and reachable.
4) Run `npx prisma db push` and then `npx prisma db seed`.
5) Restart both apps after any env change.
6) Clear browser cache if you changed `NEXT_PUBLIC_*` values.

You can also open:

- [Backend Guide](./backend.md) for API endpoints and auth flow.
- [Frontend Guide](./frontend.md) for UI routes and scripts.
- [Database Guide](./database.md) for Prisma schema and data model.
