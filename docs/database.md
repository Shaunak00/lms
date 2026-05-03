# Database Guide

This guide explains schema setup and Prisma workflow for `apps/api`.

## Database setup

This project uses Prisma with PostgreSQL.
The default setup is Supabase Postgres.

Environment file:

- `apps/api/.env`

Required values:

- `DATABASE_URL`
- `DIRECT_URL`

`DATABASE_URL` should usually point to the pooler for app queries.
`DIRECT_URL` is used by Prisma for migrations and direct operations.

## Where schema lives

- `apps/api/prisma/schema.prisma`
- `apps/api/prisma.config.ts`
- `apps/api/prisma/seed.ts`
- `apps/api/prisma/.env` (not tracked; use root `.env` in api)

## Key entities in schema

- `User` with roles and status
- `Course` with status, difficulty, category, price, and featured flag
- `Module` linked to one course
- `Lesson` linked to one module
- `LessonContent` linked to one lesson
- `CourseTrainer` linking trainers to courses
- `Enrollment` linking students and courses
- `LessonProgress` tracking student completion
- `CourseSchedule` for calendar cohorts
- `Review` for course ratings
- `Notification` for message feed
- `CmsContent`, `Testimonial`, `Faq` for public website content
- `RefreshToken`, `VerificationToken`, `PasswordResetToken` for auth flows

## Schema file structure

- Enums:
  - `UserRole` (admin, trainer, coordinator, student)
  - `UserStatus` (unverified, active, inactive)
  - `CourseStatus`, `CourseCategory`, `CourseDifficulty`
  - `LessonContentType`, `ScheduleStatus`, `NotificationStatus`, `CmsContentType`
- Models:
  - `User`, `Course`, `CourseTrainer`, `Module`, `Lesson`, `LessonContent`
  - `Enrollment`, `LessonProgress`, `CourseSchedule`
  - `Review`, `Notification`, `CmsContent`, `Testimonial`, `Faq`
  - `RefreshToken`, `VerificationToken`, `PasswordResetToken`

## Prisma workflow

Run from repo root:

```bash
npm run db:push
npm run db:seed
```

You can also run Prisma commands from API workspace:

```bash
npm --workspace @ai-learning/api run db:push
npm --workspace @ai-learning/api run db:seed
```

Useful Prisma commands:

- `npx prisma db pull` to inspect remote schema locally
- `npx prisma studio` for a local data browser
- `npx prisma generate` if client code is missing

## Seed data

`apps/api/prisma/seed.ts` creates demo users and starter data.

Seeded accounts:

- `admin@ascentai.dev`
- `trainer@ascentai.dev`
- `coordinator@ascentai.dev`
- `student@ascentai.dev`

Default password for all seed users:

- `Password123!`

## Relationship notes

- One course can have many modules.
- One module can have many lessons.
- One lesson can have many contents and many progress rows.
- One user can have many enrollments and many assigned courses.
- One course can have many schedules and one schedule can include many enrollments.

## Notes for production hardening

- Keep real credentials in secret managers, not source control.
- Use connection timeout and pool settings suitable for your hosting.
- Prefer least-privilege roles in PostgreSQL.
- Rotate JWT and service keys regularly.
