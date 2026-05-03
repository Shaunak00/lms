# Troubleshooting Guide

This guide helps with the issues most likely in local development.

## 1) Backend won’t start

### Error: Cannot find module / missing compile errors

- Make sure dependencies are installed: `npm install`
- Run from repo root, not a nested folder: `npm run dev:api`
- Check `apps/api/package.json` scripts if you changed files manually.

### Error: `Cannot connect to DATABASE_URL` or Prisma connection errors

- In `apps/api/.env`, verify `DATABASE_URL` and `DIRECT_URL`.
- Ensure host/port is reachable from your machine.
- Confirm username/password in URL are current.
- Restart backend after any `.env` change.

### Error: `P2002` / unique constraint violations when seeding

- `db:seed` may have been run multiple times.
- Run `npx prisma db push` only, then `npx prisma db seed` once.
- In a fresh reset, clear data manually or recreate the database.

## 2) Frontend login/session issues

### Login succeeds but you still see public links

- Hard refresh browser (clear cache).
- Confirm `NEXT_PUBLIC_API_URL` is `http://localhost:4000`.
- Confirm backend is running and `/auth/login` is returning success.
- Confirm cookies are not blocked by browser privacy settings.

### 401 on protected routes

- Backend session endpoints require valid access token and user role.
- Re-login to refresh token/cookie pair.
- If it persists, check that API URL and CORS allow your frontend origin.

## 3) “Public role links appear for all users”

- Hard refresh after login.
- Clear old local storage/session from previous builds.
- Confirm middleware/route guards are in place (for example dashboard pages use role checks).

## 4) API is slow / times out

- Use `P2024` and connection limit messages as signal of DB pooling limits.
- Check `DATABASE_URL` includes pool options (current template includes `connection_limit`, `pool_timeout`, `connect_timeout`).
- Reduce repeated full reloads; dashboard actions should use one request per user action.

## 5) CORS errors

- In backend env, set either `CLIENT_URL` or `CLIENT_URLS` to match exact frontend URL:
  - `http://localhost:3000`
  - `http://127.0.0.1:3000`
- If using a custom domain, add it exactly.

## 6) No course content inside modules

- Enrollment endpoint now returns lesson content in `/enrollments/:id`.
- Confirm the current enrolled course data in UI uses this endpoint.
- Confirm lessons have content in DB (`LessonContent` rows).

## 7) Prisma schema drift or DB seems empty

- Confirm `.env` points to correct database.
- Run:

```bash
npm run db:push
npm run db:seed
```

- Run Prisma Studio to inspect tables:

```bash
npx prisma studio
```

## 8) Git / GitHub push issues

### Pushing fails with auth errors

- Use the current remote URL with a Personal Access Token for that push.
- Make sure the PAT has repo write permission.

### Wrong repo branch

- Branch is expected to be `main`.
- Check with `git branch --show-current` and push with:

```bash
git push -u lms main
```

## Quick recovery sequence (fastest way)

1) Save env changes
2) Stop app processes
3) `npm install`
4) `npm run db:push`
5) `npm run db:seed`
6) `npm run dev`
7) Hard refresh browser
