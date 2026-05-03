# Frontend Documentation

This guide focuses on the Next.js frontend in `apps/web`.

## Stack

- Next.js App Router
- React 19
- TypeScript
- Cookie-based session reads from backend API
- Supabase client helpers (optional in current build)

## Run frontend

From repo root:

```bash
npm run dev:web
```

or with both apps:

```bash
npm run dev
```

Frontend URL: `http://localhost:3000`

## Required frontend environment

Set `apps/web/.env.local` from the example:

- `NEXT_PUBLIC_API_URL`: backend URL (default in file is `http://localhost:4000`)
- `NEXT_PUBLIC_SUPABASE_URL`: your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: public anon/publishable key

## Route map for learning the app

- `/` homepage with hero and public course list
- `/auth/login` login page
- `/auth/register` register page
- `/auth/forgot-password` request password flow
- `/auth/reset-password` reset password form
- `/courses` public course catalog
- `/courses/[id]` public course detail page
- `/dashboard/student` student dashboard
- `/dashboard/student/courses/[id]` enrolled course workspace
- `/dashboard/trainer` trainer dashboard
- `/dashboard/coordinator` coordinator dashboard
- `/dashboard/admin` admin dashboard

## API base and network behavior

The frontend sends requests to `NEXT_PUBLIC_API_URL`.
Authenticated requests send cookies and token-based headers. Most authenticated pages use server-side session checks.

Public pages prefer cached reads.
User dashboards use no-store behavior because they need fresh session and role data.

## Folder overview

- `apps/web/app`: Next.js route files and pages
- `apps/web/components`: reusable UI and forms
- `apps/web/lib`: API helpers, session helpers, and types
- `apps/web/app/globals.css`: global styles and theme tokens
- `apps/web/public` (if added in future): static assets

## Useful frontend checks

1) Open homepage and make sure the header switches from `Login`/`Get Started` when signed in.
2) Log in with one of the seed accounts and check role-specific dashboard access.
3) On student dashboard, open a course card and open a lesson.
4) On admin dashboard, update hero content and verify CMS items show on homepage.
5) Run `npm run build` if you want production compile sanity.

## Common fixes

- If the page keeps loading forever, make sure backend is running on port 4000.
- If API calls fail with CORS, verify `CLIENT_URL`/`CLIENT_URLS` in `apps/api/.env`.
- If old values keep showing, use hard refresh in browser.

## Important scripts

- `npm run dev:web`
- `npm run build` from root (via `npm run build:web`)
- `npm run typecheck:web`
