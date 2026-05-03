# Backend Documentation

This guide covers API server setup in `apps/api`.

## Stack

- Express
- Prisma ORM
- PostgreSQL through Prisma datasource
- JWT for auth tokens
- zod for request validation
- Role-based middleware for protected routes

## Run backend

From repo root:

```bash
npm run dev:api
```

Backend URL is by default `http://localhost:4000`.

Health endpoint:

```bash
GET http://localhost:4000/health
```

## Required backend environment

Set `apps/api/.env` from `.env.example`.

Minimum required variables:

- `DATABASE_URL`
- `DIRECT_URL`
- `PORT`
- `CLIENT_URL` or `CLIENT_URLS`
- `JWT_ISSUER`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Route structure

Routes are mounted in `apps/api/src/app.ts` with these prefixes:

- `/auth`
- `/users`
- `/courses`
- `/enrollments`
- `/schedules`
- `/media`
- `/notifications`
- `/cms`
- `/admin`

Auth routes include:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/refresh`
- `GET /auth/session`
- `POST /auth/verify-email`
- `POST /auth/resend-verification`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`

User routes:

- `GET /users/me`
- `PATCH /users/me`
- `PATCH /users/me/password`
- `GET /users` (admin)
- `POST /users` (admin)
- `GET /users/:id` (admin)
- `PATCH /users/:id` (admin)
- `DELETE /users/:id` (admin)

Course routes:

- `GET /courses`
- `GET /courses/my`
- `POST /courses`
- `GET /courses/:id`
- `PATCH /courses/:id`
- `DELETE /courses/:id` (archives as `archived`)
- `POST /courses/:id/submit`
- `POST /courses/:id/approve`
- `POST /courses/:id/reject`
- `PATCH /courses/:id/feature`
- `GET /courses/:id/enrollments`
- `GET /courses/:id/modules`
- `POST /courses/:id/modules`
- `PATCH /modules/:id`
- `DELETE /modules/:id`
- `GET /modules/:id/lessons`
- `POST /modules/:id/lessons`
- `PATCH /lessons/:id`
- `DELETE /lessons/:id`
- `POST /lessons/:id/contents`
- `PATCH /lesson-contents/:id`
- `DELETE /lesson-contents/:id`
- `GET /:id/reviews`
- `POST /:id/reviews`
- `PATCH /reviews/:id`
- `DELETE /reviews/:id`

Enrollment routes:

- `POST /course/:courseId`
- `GET /`
- `GET /:id`
- `POST /:id/lessons/:lessonId/complete`
- `GET /:id/progress`

Schedule routes:

- `GET /`
- `GET /:id`
- `POST /`
- `PATCH /:id`
- `POST /:id/cancel`
- `GET /:id/enrollments`

CMS routes:

- `GET /home`
- `GET /content`
- `PATCH /content/:key` (admin)
- `GET /testimonials`
- `GET /testimonials/all` (admin)
- `POST /testimonials`
- `PATCH /testimonials/:id`
- `DELETE /testimonials/:id`
- `GET /faqs`
- `GET /faqs/all` (admin)
- `POST /faqs`
- `PATCH /faqs/:id`
- `DELETE /faqs/:id`

Notification routes:

- `GET /me`
- `GET /` (admin)
- `POST /broadcast` (admin)

Media routes:

- `POST /upload-url`
- `POST /confirm`

Admin routes:

- `GET /courses`
- `GET /analytics/overview`
- `GET /analytics/users`
- `GET /analytics/enrollments`
- `GET /analytics/courses/top`

## Auth behavior

All secure routes use `requireAuth` and role checks where needed.
Auth middleware expects JWT in `Authorization` header for server calls and cookies for browser session flow.

## Response format

All successful responses follow:

```json
{
  "success": true,
  "data": ...,
  "meta": ...
}
```

Error response format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

## Useful backend checks

- Open `http://localhost:4000/health` to confirm server is up.
- Create a new user or use seed accounts and verify `/auth/login` returns session data.
- Verify protected endpoint with bearer/access token and cookies.

## Useful backend scripts

- `npm --workspace @ai-learning/api run dev`
- `npm --workspace @ai-learning/api run build`
- `npm --workspace @ai-learning/api run db:push`
- `npm --workspace @ai-learning/api run db:seed`
