# Product Requirements Document (PRD)
## AI Learning Platform

**Document Version:** 1.0
**Date:** April 14, 2026
**Status:** Draft
**Owner:** Product Management

---

## Table of Contents

1. [Product Overview & Goals](#1-product-overview--goals)
2. [User Personas](#2-user-personas)
3. [Feature Breakdown by Role](#3-feature-breakdown-by-role)
4. [Authentication & Authorization](#4-authentication--authorization)
5. [Course Management](#5-course-management)
6. [Frontend Pages & Wireframe Descriptions](#6-frontend-pages--wireframe-descriptions)
7. [Admin Dashboard](#7-admin-dashboard)
8. [Notifications](#8-notifications)
9. [Database Schema](#9-database-schema)
10. [API Structure](#10-api-structure)
11. [Tech Stack Recommendation](#11-tech-stack-recommendation)
12. [Non-Functional Requirements](#12-non-functional-requirements)
13. [Optional Enhancements (Phase 2)](#13-optional-enhancements-phase-2)
14. [Risks & Assumptions](#14-risks--assumptions)

---

## 1. Product Overview & Goals

### Vision Statement

To be the leading online destination for AI education — empowering students worldwide to acquire practical AI skills through structured, expert-led courses in a seamless, modern digital learning environment.

### Business Objectives

- Launch a scalable, multi-role AI education platform within Phase 1 scope
- Attract and retain students through high-quality course content and a smooth learning experience
- Enable trainers to independently manage and publish their courses
- Provide coordinators with tools to orchestrate scheduling and enrollment
- Give admins complete control over platform content, users, and analytics

### Success Metrics (KPIs)

| Metric | Target (6 months post-launch) |
|---|---|
| Registered users | 5,000+ |
| Course enrollments | 10,000+ |
| Monthly Active Users (MAU) | 2,000+ |
| Course completion rate | ≥ 60% |
| Average page load time | < 2 seconds |
| Platform uptime | 99.9% |
| Net Promoter Score (NPS) | ≥ 40 |

### Scope — Phase 1

Phase 1 covers the core platform: user authentication, role-based dashboards, course creation and enrollment, content management, email notifications, and admin analytics. Payment and live class integrations are deferred to Phase 2.

---

## 2. User Personas

### Persona 1 — Admin (Platform Owner / Operations Manager)

- **Name:** Arjun, 38
- **Role:** Platform Administrator
- **Tech Comfort:** High
- **Goals:**
  - Oversee the entire platform from a single dashboard
  - Quickly onboard new trainers and manage their courses
  - Monitor revenue, enrollment trends, and user growth
  - Maintain content quality through a moderation workflow
- **Pain Points:**
  - Manual user management across multiple tools is time-consuming
  - Lack of real-time analytics makes it hard to make data-driven decisions
  - No central content control leads to inconsistent course quality
- **Needs:** A powerful admin dashboard with user management, analytics, CMS controls, and course approval workflows

---

### Persona 2 — Trainer (Subject Matter Expert)

- **Name:** Priya, 34
- **Role:** AI/ML Educator
- **Tech Comfort:** Medium-High
- **Goals:**
  - Create and publish structured courses without needing developer help
  - Upload and organize video lectures, PDFs, and assignments
  - Track which students are progressing and where they drop off
- **Pain Points:**
  - Uploading and managing course materials across separate tools is fragmented
  - No visibility into student engagement or progress
  - Unclear approval process for new courses
- **Needs:** A self-service course builder with media upload, module/lesson organization, and a student progress dashboard

---

### Persona 3 — Coordinator (Operations / Academic Coordinator)

- **Name:** Meena, 30
- **Role:** Course Coordinator
- **Tech Comfort:** Medium
- **Goals:**
  - Schedule courses and assign qualified trainers
  - Monitor enrollment numbers across all courses
  - Communicate updates to students and trainers efficiently
- **Pain Points:**
  - Scheduling conflicts are discovered too late
  - No single view of all courses, their trainers, and enrollment counts
  - Relies on email threads to coordinate, which is error-prone
- **Needs:** A scheduling and assignment interface with enrollment visibility and notification tools

---

### Persona 4 — Student (Learner)

- **Name:** Rahul, 22
- **Role:** Aspiring AI Engineer / Professional Upskiller
- **Tech Comfort:** Medium
- **Goals:**
  - Find and enroll in relevant AI courses quickly
  - Access course materials at their own pace
  - Track personal progress and earn certificates on completion
- **Pain Points:**
  - Difficulty filtering courses by topic, level, or duration
  - No clear progress indicator to know how far along they are
  - Lack of completion certificates reduces motivation
- **Needs:** A clean course browser, personal dashboard with progress tracking, and certificate downloads

---

## 3. Feature Breakdown by Role

### 3.1 Admin Features

#### User Management
- View, search, filter, and sort all registered users
- Create new user accounts manually (assign any role)
- Edit user profiles and change roles
- Deactivate or permanently delete user accounts
- Bulk import users via CSV
- View login history and activity logs per user

#### Course Management
- View all courses on the platform (published, draft, pending review)
- Approve or reject courses submitted by trainers
- Edit any course content, pricing, or metadata
- Feature specific courses on the homepage
- Archive or permanently delete courses
- Assign categories and tags to courses

#### Content Management System (CMS)
- Edit homepage hero banner text and images
- Manage featured courses section (drag-and-drop ordering)
- Add, edit, or delete FAQ entries
- Manage testimonials (add, edit, publish/unpublish)
- Update footer content (links, social handles, contact info)
- Manage static pages (About Us, Privacy Policy, Terms of Service)

#### Analytics Dashboard
- Total users, active users, new registrations (daily/weekly/monthly)
- Total enrollments and completion rates per course
- Revenue overview (once payment is integrated in Phase 2)
- Top-performing courses by enrollment and rating
- User growth trend charts

#### Notification Management
- Configure email notification templates
- Trigger manual announcements to all users or filtered segments

---

### 3.2 Trainer Features

#### Course Creation & Management
- Create a new course with: title, description, category, difficulty level, duration estimate, pricing (free or paid), and thumbnail image
- Organize course content into Modules → Lessons → Content items
- Set course status: Draft, Submitted for Review, Published
- Edit course details at any time (edits to published courses go back to review)
- Archive courses

#### Media Upload
- Upload video lessons (MP4, MOV) directly or link to external video URLs (YouTube, Vimeo)
- Upload supplementary materials: PDFs, slides, zip files, external links
- Create assignment/quiz questions per lesson (text-based, multiple choice)
- Reorder modules and lessons via drag-and-drop

#### Student Progress Tracking
- View per-course enrollment list with student names and progress percentages
- See which lessons have the highest drop-off rates
- Export student progress reports as CSV

---

### 3.3 Coordinator Features

#### Scheduling
- Create a course schedule (start date, end date, session days/times)
- Link a schedule to an existing published course
- Edit or cancel existing schedules
- View a calendar overview of all active and upcoming course schedules

#### Trainer Assignment
- Assign one or more trainers to a scheduled course
- Reassign trainers in case of conflicts
- View trainer availability and existing assignment load

#### Enrollment Monitoring
- View enrollment counts across all courses in real time
- Set maximum enrollment caps per schedule
- Close enrollment for a specific schedule
- Export enrollment lists per course

---

### 3.4 Student Features

#### Course Discovery
- Browse all published courses with thumbnail, title, trainer name, duration, difficulty, and rating
- Filter courses by: category, difficulty level, duration range, price (free/paid), rating
- Search courses by keyword (title, description, trainer name)
- View course detail pages with full syllabus, trainer bio, and reviews

#### Enrollment
- Enroll in free courses with one click
- Add paid courses to cart and proceed to checkout (Phase 2)
- View enrollment confirmation and receive email notification
- Access enrolled courses from personal dashboard

#### Learning Experience
- Navigate course content: modules, lessons, videos, PDFs, and assignments
- Mark lessons as complete
- Resume from where they left off (last-watched lesson saved)
- Submit assignments and receive confirmation

#### Progress Tracking
- Visual progress bar per enrolled course
- Lesson-level completion checklist within each course
- Certificate generated and downloadable upon 100% course completion

---

## 4. Authentication & Authorization

### Authentication Flow

```
User visits Login page
    → Enters email + password
    → Backend validates credentials
    → If valid: issues JWT access token (15 min) + refresh token (7 days, HTTP-only cookie)
    → Frontend stores access token in memory (not localStorage)
    → On token expiry: silent refresh using HTTP-only cookie
    → On logout: refresh token revoked server-side
```

### Registration Flow

```
User fills registration form (name, email, password, role selection)
    → Backend creates user with status: "unverified"
    → Sends email verification link (token valid 24 hours)
    → User clicks link → status updated to "active"
    → User redirected to role-specific dashboard
```

### Password Reset Flow

```
User clicks "Forgot Password" → enters email
    → Backend sends reset link (token valid 1 hour, one-time use)
    → User clicks link → enters new password
    → Token invalidated → user redirected to login
```

### Role-Based Access Control (RBAC) Matrix

| Feature / Action | Admin | Trainer | Coordinator | Student |
|---|:---:|:---:|:---:|:---:|
| Manage all users | Yes | No | No | No |
| Create/edit courses | Yes | Own only | No | No |
| Approve courses | Yes | No | No | No |
| Edit CMS content | Yes | No | No | No |
| View analytics dashboard | Yes | Limited | Limited | No |
| Assign trainers to schedules | Yes | No | Yes | No |
| Create/edit schedules | Yes | No | Yes | No |
| Enroll in courses | No | No | No | Yes |
| View own progress | No | No | No | Yes |
| Upload media to courses | Yes | Yes | No | No |
| View student progress (own course) | Yes | Yes | Yes | No |

### Security Requirements

- Passwords hashed using bcrypt (cost factor ≥ 12)
- JWT signed with RS256 (asymmetric keys)
- Refresh tokens stored in HTTP-only, Secure, SameSite=Strict cookies
- Rate limiting on all auth endpoints (max 10 requests/minute per IP)
- Email enumeration protection (same response for existing and non-existing emails on password reset)
- Input validation and sanitization on all fields (server-side)

---

## 5. Course Management

### Content Hierarchy

```
Course
├── Metadata (title, description, category, difficulty, duration, price, thumbnail)
├── Module 1
│   ├── Lesson 1.1
│   │   ├── Video (uploaded or linked)
│   │   ├── PDF / Resource attachment
│   │   └── Assignment / Quiz
│   └── Lesson 1.2
│       └── Video
├── Module 2
│   └── Lesson 2.1
│       ├── Video
│       └── PDF
└── Module N
```

### Course Lifecycle / Status Flow

```
Draft → Submitted for Review → Approved (Published) → Archived
                             ↘ Rejected (with feedback) → Draft (trainer revises)
```

### Course Attributes

| Field | Type | Notes |
|---|---|---|
| Title | String (max 120 chars) | Required |
| Description | Rich text (markdown) | Required |
| Category | Enum (see below) | Required |
| Difficulty | Enum: Beginner / Intermediate / Advanced | Required |
| Duration (est.) | Integer (hours) | Required |
| Price | Decimal | 0 = free |
| Thumbnail | Image URL | Required |
| Trailer video | Video URL | Optional |
| Tags | Array of strings | Optional, max 10 |
| Status | Enum: Draft / In Review / Published / Archived | System-managed |
| Trainer(s) | FK to Users | Required |

### Categories (Initial Set)

- Machine Learning
- Deep Learning
- Natural Language Processing (NLP)
- Computer Vision
- Data Science & Analytics
- MLOps & Deployment
- AI Ethics & Governance
- Generative AI & LLMs

### Media Handling

- **Video:** Uploaded to cloud storage (AWS S3); transcoded via a media processing service (e.g., AWS Elastic Transcoder or MediaConvert) to HLS format for adaptive bitrate streaming. Alternatively, trainers may link external YouTube/Vimeo URLs.
- **PDFs & Files:** Uploaded to S3 with pre-signed URLs for time-limited access (prevents direct sharing of links)
- **Assignments:** Stored as structured JSON in the database (question text, type, options, correct answer)
- **File size limits:** Video ≤ 4 GB per file, PDFs ≤ 50 MB per file

### Enrollment Management

- Students can enroll in any published, non-capacity-capped course
- Coordinators can set a max enrollment cap per schedule
- When a cap is reached, enrollment closes automatically; a waitlist can optionally be enabled (Phase 2)
- Enrollment records track: student ID, course ID, schedule ID (if applicable), enrolled date, completion status, progress percentage

---

## 6. Frontend Pages & Wireframe Descriptions

### 6.1 Homepage (Public)

**Layout:** Full-width hero → Featured Courses → Categories strip → Testimonials → Footer

- **Hero Section:** Large banner with headline ("Learn AI. Build the Future."), subheadline, and a primary CTA button ("Explore Courses"). Background: gradient or illustration.
- **Featured Courses Row:** Horizontal scroll of 4–6 course cards. Each card shows: thumbnail, course title, trainer name, difficulty badge, rating stars, price/Free label.
- **Categories Strip:** Icon + label tiles for each category (8 total). Clicking a category navigates to Course Listing filtered by that category.
- **Testimonials Section:** 3-column grid of testimonial cards with student name, photo placeholder, course taken, and quote text.
- **Footer:** Logo, nav links (About, FAQ, Contact), social media icons, copyright.

---

### 6.2 Course Listing Page (Public)

**Layout:** Filter sidebar (left, collapsible on mobile) + Course card grid (right)

- **Search Bar:** Top of page, keyword search with real-time debouncing (300ms).
- **Filters (sidebar):**
  - Category (multi-select checkboxes)
  - Difficulty (Beginner / Intermediate / Advanced)
  - Price (All / Free / Paid)
  - Duration (< 5 hrs / 5–20 hrs / 20+ hrs)
  - Rating (4+ stars / 3+ stars)
- **Sort Options:** Most Popular / Newest / Highest Rated / Price: Low to High
- **Course Cards (grid):** 3 columns (desktop), 2 (tablet), 1 (mobile). Each card: thumbnail, title, trainer, difficulty badge, duration, rating, price.
- **Pagination:** Load more button or numbered pagination at bottom.
- **No Results State:** Friendly illustration + message + suggestion to clear filters.

---

### 6.3 Course Detail Page (Public / Authenticated)

**Layout:** Two-column above the fold (course info left, enrollment widget right) → Full-width syllabus below

- **Left Column:**
  - Course title (H1), breadcrumb (Home → Category → Course)
  - Short description (2–3 sentences)
  - Metadata row: Difficulty badge, duration, last updated date, language
  - Trainer avatar, name, and short bio
  - Rating breakdown (5-star distribution bar chart)
  - Student reviews section (paginated, 5 per page)
- **Right Column (sticky enrollment widget):**
  - Course thumbnail / trailer preview button
  - Price (or "Free")
  - "Enroll Now" / "Go to Course" CTA button (contextual to auth state)
  - What you'll learn (bullet list, max 8 items)
  - 30-day money-back badge (Phase 2, when paid courses exist)
- **Syllabus Section (below fold):**
  - Accordion list of Modules; each expands to show Lessons with type icons (video, PDF, quiz)
  - Lesson duration shown for video lessons
  - Preview-unlocked lessons can be played inline for logged-out users

---

### 6.4 Student Dashboard

**Layout:** Left nav sidebar + main content area

- **Sidebar Links:** My Courses, Progress, Certificates, Profile, Settings
- **My Courses Tab:** Grid of enrolled course cards with a progress bar (percentage complete), "Continue" button, and last-accessed date.
- **Progress Tab:** List view of all enrollments with a per-course progress breakdown (modules completed / total modules).
- **Certificates Tab:** Cards for completed courses with a "Download Certificate" button (PDF).
- **Profile Tab:** Edit name, bio, profile picture, and password change form.

---

### 6.5 Trainer Dashboard

**Layout:** Left nav sidebar + main content area

- **Sidebar Links:** My Courses, Create Course, Student Progress, Profile
- **My Courses Tab:** Table of trainer's courses with columns: Title, Status, Enrollments, Rating, Actions (Edit / Archive / View Progress).
- **Create / Edit Course:**
  - Multi-step form: Step 1 (Basic Info) → Step 2 (Media & Content) → Step 3 (Modules & Lessons) → Step 4 (Preview & Submit)
  - Drag-and-drop reordering of modules and lessons
  - Inline video player preview before saving
- **Student Progress Tab:** Per-course dropdown → table of students with progress %, lessons completed, last active date.

---

### 6.6 Coordinator Dashboard

**Layout:** Left nav sidebar + main content area

- **Sidebar Links:** Schedules, Trainer Assignment, Enrollment Overview, Calendar
- **Schedules Tab:** Table of all schedules with: course name, trainer(s), start/end dates, enrolled count / cap, status (Upcoming / Active / Completed / Cancelled). Actions: Edit, Cancel, View Enrollments.
- **Create Schedule Form:** Select course (dropdown), select trainer(s) (multi-select), set start/end date, set session times, set enrollment cap.
- **Calendar View:** Monthly calendar showing scheduled courses as colored event blocks. Click an event to see details.
- **Enrollment Overview:** Summary cards (Total Active Courses, Total Enrollments, Courses Near Capacity). Detailed table below.

---

### 6.7 Admin Dashboard

Described in detail in [Section 7](#7-admin-dashboard).

---

### 6.8 Authentication Pages

- **Login:** Centered card — Email input, Password input (with show/hide toggle), "Forgot Password?" link, Submit button. Error state inline below the form.
- **Register:** Same card layout — Name, Email, Password, Confirm Password, Role selector (Student / Trainer — Coordinator and Admin accounts are created by Admin only), and terms checkbox.
- **Verify Email:** Full-page confirmation message after registration. Option to resend verification email.
- **Forgot Password:** Email input + Submit. Success message: "If this email exists, a reset link has been sent."
- **Reset Password:** New password + Confirm password inputs. Token validated server-side on page load; expired token shows an error with a "request new link" option.

---

## 7. Admin Dashboard

### Layout

Top navigation bar (logo, admin name, logout) + collapsible left sidebar + main content area.

### Sidebar Navigation

- Overview (default landing)
- Users
- Courses
- Schedules
- CMS
- Notifications
- Settings

---

### 7.1 Overview (Analytics)

**Summary Cards Row:**
- Total Registered Users | Active Users (last 30 days) | New Registrations (this week)
- Total Courses | Published Courses | Pending Review
- Total Enrollments | Completions | Completion Rate %

**Charts:**
- User Growth: Line chart (daily new registrations, last 90 days)
- Enrollment Trends: Bar chart (monthly enrollments, last 12 months)
- Top 5 Courses by Enrollment: Horizontal bar chart
- Course Status Breakdown: Donut chart (Published / Draft / In Review / Archived)

---

### 7.2 User Management Panel

- **Table:** All users with columns: Name, Email, Role, Status (Active/Inactive), Registered Date, Last Login. Sortable and filterable by role and status.
- **Search:** Real-time search by name or email.
- **Actions per row:** View Profile, Edit Role, Deactivate/Activate, Delete (with confirmation modal).
- **Create User Button:** Opens a modal form — Name, Email, Temporary Password, Role.
- **Bulk Actions:** Select multiple users → Deactivate, Change Role, Delete.

---

### 7.3 Course Moderation

- **Tabs:** All | Pending Review | Published | Archived
- **Table columns:** Course Title, Trainer, Category, Submitted Date, Status, Actions.
- **Actions:** View full course preview → Approve (publishes) / Reject (opens a form to enter feedback sent to trainer) / Edit directly / Archive.
- **Rejection Feedback:** Free-text field + checklist of common issues (e.g., "Content quality", "Missing modules", "Policy violation").

---

### 7.4 Content Management System (CMS)

- **Homepage Banner:** Form to update hero title, subtitle, CTA button text, and background image URL. Live preview panel on the right.
- **Featured Courses:** Multi-select from published courses; drag-and-drop to reorder; max 6 featured.
- **Testimonials:** Table of testimonials (Name, Course, Quote, Status). Add/Edit/Delete with a modal form. Toggle publish/unpublish.
- **FAQs:** Accordion list of FAQ entries. Add/Edit/Delete; drag-and-drop reorder.
- **Static Pages:** Rich-text editor (WYSIWYG / Markdown) for About Us, Privacy Policy, Terms of Service.

---

### 7.5 Settings

- Platform name, logo, and primary brand color
- Email sender name and reply-to address
- Default enrollment settings (open/closed)
- Maintenance mode toggle

---

## 8. Notifications

### Email Notification Triggers

| Trigger Event | Recipient(s) | Email Subject | Key Content |
|---|---|---|---|
| New user registration | Student / Trainer | "Welcome to [Platform Name]!" | Verify email CTA |
| Email verification | User | "Verify your email address" | Verification link |
| Password reset requested | User | "Reset your password" | Reset link, expires in 1 hour |
| Course enrollment confirmed | Student | "You're enrolled in [Course Name]!" | Course link, start date if scheduled |
| Course approved by admin | Trainer | "Your course has been approved!" | Course name, link to view live course |
| Course rejected by admin | Trainer | "Action needed on your course" | Course name, rejection reason |
| New student enrolled | Trainer | "A new student enrolled in [Course Name]" | Student name, current total enrollments |
| Course schedule created | Enrolled Students | "A new session of [Course Name] is scheduled" | Start date, trainer, enrollment link |
| Course schedule cancelled | Enrolled Students & Trainer | "Session cancelled: [Course Name]" | Cancellation reason (if provided) |
| Trainer assigned to course | Trainer | "You've been assigned to [Course Name]" | Course details, coordinator contact |
| Course completion | Student | "Congratulations! You've completed [Course Name]" | Certificate download link |

### Notification Implementation

- All emails sent via a transactional email service (e.g., AWS SES, SendGrid, or Postmark)
- Email templates stored in the database for admin customization
- A notification log table records every sent notification (recipient, type, timestamp, status: sent/failed)
- Failed notifications queued for retry (max 3 attempts with exponential backoff)
- Unsubscribe link included in all non-transactional emails (in compliance with CAN-SPAM / GDPR)

---

## 9. Database Schema

### High-Level Entity Relationship Overview

```
users ──< enrollments >── courses
users ──< course_trainers >── courses
courses ──< modules ──< lessons ──< lesson_contents
courses ──< course_schedules
users ──< notifications
courses ──< reviews
```

---

### Core Tables

#### `users`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| password_hash | VARCHAR(255) | NOT NULL |
| role | ENUM(admin, trainer, coordinator, student) | NOT NULL |
| status | ENUM(unverified, active, inactive) | DEFAULT unverified |
| profile_picture_url | TEXT | NULLABLE |
| bio | TEXT | NULLABLE |
| email_verified_at | TIMESTAMP | NULLABLE |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | |

---

#### `refresh_tokens`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| user_id | UUID | FK → users.id |
| token_hash | VARCHAR(255) | NOT NULL |
| expires_at | TIMESTAMP | NOT NULL |
| revoked | BOOLEAN | DEFAULT false |
| created_at | TIMESTAMP | DEFAULT NOW() |

---

#### `courses`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| title | VARCHAR(120) | NOT NULL |
| description | TEXT | NOT NULL (markdown) |
| category | ENUM(ml, dl, nlp, cv, data_science, mlops, ai_ethics, gen_ai) | NOT NULL |
| difficulty | ENUM(beginner, intermediate, advanced) | NOT NULL |
| duration_hours | INTEGER | NOT NULL |
| price | DECIMAL(10,2) | DEFAULT 0.00 |
| thumbnail_url | TEXT | NOT NULL |
| trailer_video_url | TEXT | NULLABLE |
| tags | TEXT[] | NULLABLE |
| status | ENUM(draft, in_review, published, archived) | DEFAULT draft |
| is_featured | BOOLEAN | DEFAULT false |
| rejection_feedback | TEXT | NULLABLE |
| created_by | UUID | FK → users.id |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | |

---

#### `course_trainers`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| course_id | UUID | FK → courses.id |
| trainer_id | UUID | FK → users.id |
| assigned_at | TIMESTAMP | DEFAULT NOW() |

---

#### `modules`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| course_id | UUID | FK → courses.id |
| title | VARCHAR(200) | NOT NULL |
| order_index | INTEGER | NOT NULL |
| created_at | TIMESTAMP | DEFAULT NOW() |

---

#### `lessons`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| module_id | UUID | FK → modules.id |
| title | VARCHAR(200) | NOT NULL |
| order_index | INTEGER | NOT NULL |
| is_preview | BOOLEAN | DEFAULT false |
| created_at | TIMESTAMP | DEFAULT NOW() |

---

#### `lesson_contents`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| lesson_id | UUID | FK → lessons.id |
| content_type | ENUM(video, pdf, assignment, external_link) | NOT NULL |
| title | VARCHAR(200) | NULLABLE |
| content_url | TEXT | NULLABLE (for video, pdf, link) |
| content_data | JSONB | NULLABLE (for assignment: questions array) |
| duration_seconds | INTEGER | NULLABLE (for videos) |
| order_index | INTEGER | NOT NULL |
| created_at | TIMESTAMP | DEFAULT NOW() |

---

#### `enrollments`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| student_id | UUID | FK → users.id |
| course_id | UUID | FK → courses.id |
| schedule_id | UUID | FK → course_schedules.id, NULLABLE |
| enrolled_at | TIMESTAMP | DEFAULT NOW() |
| completed_at | TIMESTAMP | NULLABLE |
| progress_percent | DECIMAL(5,2) | DEFAULT 0.00 |
| last_accessed_lesson_id | UUID | FK → lessons.id, NULLABLE |
| UNIQUE | (student_id, course_id) | Prevent duplicate enrollment |

---

#### `lesson_progress`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| enrollment_id | UUID | FK → enrollments.id |
| lesson_id | UUID | FK → lessons.id |
| completed | BOOLEAN | DEFAULT false |
| completed_at | TIMESTAMP | NULLABLE |
| UNIQUE | (enrollment_id, lesson_id) | |

---

#### `course_schedules`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| course_id | UUID | FK → courses.id |
| start_date | DATE | NOT NULL |
| end_date | DATE | NOT NULL |
| session_days | TEXT[] | e.g., ["Monday","Wednesday"] |
| session_time | TIME | NULLABLE |
| max_enrollment | INTEGER | NULLABLE (NULL = unlimited) |
| status | ENUM(upcoming, active, completed, cancelled) | DEFAULT upcoming |
| created_by | UUID | FK → users.id (coordinator) |
| created_at | TIMESTAMP | DEFAULT NOW() |

---

#### `reviews`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| course_id | UUID | FK → courses.id |
| student_id | UUID | FK → users.id |
| rating | INTEGER | CHECK(rating BETWEEN 1 AND 5) |
| comment | TEXT | NULLABLE |
| created_at | TIMESTAMP | DEFAULT NOW() |
| UNIQUE | (course_id, student_id) | One review per student per course |

---

#### `notifications`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| user_id | UUID | FK → users.id |
| type | VARCHAR(100) | e.g., "course_enrolled", "course_approved" |
| subject | VARCHAR(255) | NOT NULL |
| body | TEXT | NOT NULL |
| status | ENUM(pending, sent, failed) | DEFAULT pending |
| attempts | INTEGER | DEFAULT 0 |
| sent_at | TIMESTAMP | NULLABLE |
| created_at | TIMESTAMP | DEFAULT NOW() |

---

#### `cms_content`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| key | VARCHAR(100) | UNIQUE, NOT NULL (e.g., "hero_title") |
| value | TEXT | NOT NULL |
| content_type | ENUM(text, html, markdown, image_url, json) | DEFAULT text |
| updated_by | UUID | FK → users.id |
| updated_at | TIMESTAMP | |

---

#### `testimonials`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| student_name | VARCHAR(100) | NOT NULL |
| course_name | VARCHAR(120) | NOT NULL |
| quote | TEXT | NOT NULL |
| avatar_url | TEXT | NULLABLE |
| is_published | BOOLEAN | DEFAULT false |
| order_index | INTEGER | DEFAULT 0 |

---

#### `faqs`

| Column | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| question | TEXT | NOT NULL |
| answer | TEXT | NOT NULL |
| order_index | INTEGER | DEFAULT 0 |
| is_published | BOOLEAN | DEFAULT true |

---

## 10. API Structure

All endpoints are prefixed with `/api/v1`. Authentication required unless marked `[Public]`. Request and response bodies are JSON.

### 10.1 Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/auth/register` | Register a new user account | Public |
| POST | `/auth/login` | Login and receive access + refresh tokens | Public |
| POST | `/auth/logout` | Revoke refresh token | Required |
| POST | `/auth/refresh` | Issue new access token using refresh cookie | Public |
| POST | `/auth/verify-email` | Verify email using token from link | Public |
| POST | `/auth/resend-verification` | Resend email verification link | Public |
| POST | `/auth/forgot-password` | Request password reset email | Public |
| POST | `/auth/reset-password` | Submit new password with reset token | Public |

---

### 10.2 Users

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/users/me` | Get current authenticated user's profile | Required |
| PATCH | `/users/me` | Update own name, bio, profile picture | Required |
| PATCH | `/users/me/password` | Change own password | Required |
| GET | `/users` | List all users (paginated, filterable) | Admin |
| GET | `/users/:id` | Get a specific user's profile | Admin |
| POST | `/users` | Create a new user (admin-only) | Admin |
| PATCH | `/users/:id` | Update user role or status | Admin |
| DELETE | `/users/:id` | Delete a user account | Admin |

---

### 10.3 Courses

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/courses` | List published courses (filterable, searchable, paginated) | Public |
| GET | `/courses/:id` | Get course detail (public info + syllabus) | Public |
| POST | `/courses` | Create a new course (draft) | Trainer, Admin |
| PATCH | `/courses/:id` | Update course metadata | Trainer (own), Admin |
| DELETE | `/courses/:id` | Archive or delete a course | Trainer (own), Admin |
| POST | `/courses/:id/submit` | Submit course for review | Trainer (own) |
| POST | `/courses/:id/approve` | Approve a course for publishing | Admin |
| POST | `/courses/:id/reject` | Reject with feedback | Admin |
| PATCH | `/courses/:id/feature` | Toggle featured status | Admin |
| GET | `/courses/:id/enrollments` | List enrollments for a course | Trainer (own), Admin, Coordinator |
| GET | `/courses/my` | List trainer's own courses | Trainer |

---

### 10.4 Modules & Lessons

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/courses/:id/modules` | List modules for a course | Public (published courses) |
| POST | `/courses/:id/modules` | Add a module | Trainer (own course), Admin |
| PATCH | `/modules/:id` | Update module title or order | Trainer (own course), Admin |
| DELETE | `/modules/:id` | Delete a module (and its lessons) | Trainer (own course), Admin |
| POST | `/modules/:id/reorder` | Reorder modules (send new order array) | Trainer (own course), Admin |
| GET | `/modules/:id/lessons` | List lessons in a module | Public (published) |
| POST | `/modules/:id/lessons` | Add a lesson | Trainer (own course), Admin |
| PATCH | `/lessons/:id` | Update lesson details | Trainer (own course), Admin |
| DELETE | `/lessons/:id` | Delete a lesson | Trainer (own course), Admin |
| POST | `/lessons/:id/contents` | Add content item to lesson | Trainer (own course), Admin |
| PATCH | `/lesson-contents/:id` | Update a content item | Trainer (own course), Admin |
| DELETE | `/lesson-contents/:id` | Delete a content item | Trainer (own course), Admin |

---

### 10.5 Enrollments & Progress

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/courses/:id/enroll` | Enroll student in a course | Student |
| GET | `/enrollments` | List current student's enrollments | Student |
| GET | `/enrollments/:id` | Get enrollment details and progress | Student (own), Admin |
| POST | `/enrollments/:id/lessons/:lessonId/complete` | Mark a lesson as complete | Student |
| GET | `/enrollments/:id/progress` | Get detailed progress for an enrollment | Student (own), Trainer (own course), Admin |
| GET | `/courses/:id/progress/summary` | Trainer summary: all students' progress | Trainer (own course), Admin |

---

### 10.6 Course Schedules

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/schedules` | List all schedules | Coordinator, Admin |
| GET | `/schedules/:id` | Get schedule details | Coordinator, Admin |
| POST | `/schedules` | Create a new schedule | Coordinator, Admin |
| PATCH | `/schedules/:id` | Update schedule | Coordinator, Admin |
| POST | `/schedules/:id/cancel` | Cancel a schedule | Coordinator, Admin |
| GET | `/schedules/:id/enrollments` | List enrollments for a schedule | Coordinator, Admin |

---

### 10.7 Reviews

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/courses/:id/reviews` | List reviews for a course (paginated) | Public |
| POST | `/courses/:id/reviews` | Submit a review (must be enrolled) | Student |
| PATCH | `/reviews/:id` | Edit own review | Student (own) |
| DELETE | `/reviews/:id` | Delete a review | Student (own), Admin |

---

### 10.8 Media Upload

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/media/upload-url` | Request a pre-signed S3 upload URL | Trainer, Admin |
| POST | `/media/confirm` | Confirm upload complete and save record | Trainer, Admin |

---

### 10.9 CMS

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/cms/content` | Get all CMS key-value pairs | Public |
| PATCH | `/cms/content/:key` | Update a CMS content value | Admin |
| GET | `/cms/testimonials` | List published testimonials | Public |
| GET | `/cms/testimonials/all` | List all testimonials (incl. unpublished) | Admin |
| POST | `/cms/testimonials` | Create a testimonial | Admin |
| PATCH | `/cms/testimonials/:id` | Update a testimonial | Admin |
| DELETE | `/cms/testimonials/:id` | Delete a testimonial | Admin |
| GET | `/cms/faqs` | List published FAQs | Public |
| GET | `/cms/faqs/all` | List all FAQs | Admin |
| POST | `/cms/faqs` | Create an FAQ | Admin |
| PATCH | `/cms/faqs/:id` | Update an FAQ | Admin |
| DELETE | `/cms/faqs/:id` | Delete an FAQ | Admin |

---

### 10.10 Admin / Analytics

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/admin/analytics/overview` | Summary cards data | Admin |
| GET | `/admin/analytics/users` | User growth chart data | Admin |
| GET | `/admin/analytics/enrollments` | Enrollment trend data | Admin |
| GET | `/admin/analytics/courses/top` | Top courses by enrollment | Admin |

---

### Standard API Response Format

```json
{
  "success": true,
  "data": { },
  "meta": {
    "page": 1,
    "per_page": 20,
    "total": 150
  }
}
```

Error response:

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "You do not have permission to perform this action."
  }
}
```

---

## 11. Tech Stack Recommendation

### System Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    CDN (CloudFront)                     │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼────────────┐
        │   Next.js Frontend     │  (Vercel / ECS)
        │   (SSR + Static pages) │
        └────────────┬────────────┘
                     │ HTTPS (REST API)
        ┌────────────▼────────────┐
        │    API Gateway /        │
        │    Load Balancer        │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │   Node.js / Express     │  (ECS / EC2 / Lambda)
        │   Backend (REST API)    │
        └──┬───────────────┬──────┘
           │               │
  ┌────────▼───┐    ┌──────▼──────┐
  │ PostgreSQL │    │  Redis       │
  │ (Primary + │    │  (Sessions + │
  │  Read      │    │   Cache)     │
  │  Replica)  │    └─────────────┘
  └────────────┘
           │
  ┌────────▼───────────────┐
  │ AWS S3 (Media Storage) │
  │ + MediaConvert (video  │
  │   transcoding)         │
  └────────────────────────┘
           │
  ┌────────▼───────────────┐
  │ AWS SES / SendGrid     │
  │ (Email Notifications)  │
  └────────────────────────┘
```

### Technology Choices

| Layer | Technology | Rationale |
|---|---|---|
| Frontend | Next.js 14 (App Router) | SSR for SEO, ISR for course pages, fast DX |
| Styling | Tailwind CSS + shadcn/ui | Rapid, consistent, accessible UI components |
| State Management | Zustand + React Query | Lightweight global state + server state caching |
| Backend | Node.js + Express (TypeScript) | Familiar ecosystem, JSON-native, large community |
| ORM | Prisma | Type-safe DB access, migrations, schema management |
| Database | PostgreSQL 16 | ACID compliance, rich querying, scalable |
| Cache / Sessions | Redis | Token blacklisting, API response caching, queues |
| File Storage | AWS S3 | Reliable, cost-effective, CDN-compatible |
| Video Transcoding | AWS MediaConvert | HLS output for adaptive bitrate streaming |
| CDN | AWS CloudFront | Low-latency global media delivery |
| Email | AWS SES or SendGrid | Transactional email with high deliverability |
| Auth | JWT (RS256) + HTTP-only cookies | Stateless, secure, cross-origin safe |
| API Docs | Swagger / OpenAPI 3.0 | Auto-generated, developer-friendly docs |
| Testing | Jest + Supertest (backend), Playwright (E2E) | Comprehensive test coverage |
| CI/CD | GitHub Actions | Automated lint, test, build, and deploy pipeline |
| Hosting | AWS (ECS Fargate) or Vercel + Railway | Scalable, managed infrastructure |
| Monitoring | AWS CloudWatch + Sentry | Error tracking, performance monitoring |

---

## 12. Non-Functional Requirements

### 12.1 Performance

- Homepage Time to First Byte (TTFB): < 200ms (with CDN + ISR)
- API response time (p95): < 500ms under normal load
- API response time (p95): < 2 seconds under peak load (1,000 concurrent users)
- Largest Contentful Paint (LCP): < 2.5 seconds on a 4G mobile connection
- Video stream startup time: < 3 seconds (HLS adaptive streaming)
- Database query optimization: indexes on all foreign keys and frequently filtered columns (status, category, role)

### 12.2 Security (OWASP Top 10 Compliance)

- **A01 Broken Access Control:** RBAC enforced at the API middleware layer; resource ownership validated for every write operation
- **A02 Cryptographic Failures:** TLS 1.2+ enforced; bcrypt for passwords; RS256 JWT signing; S3 pre-signed URLs with expiry
- **A03 Injection:** Parameterized queries via Prisma ORM; input validation using Zod schemas on all endpoints
- **A04 Insecure Design:** Threat modeling completed before development; principle of least privilege for all roles
- **A05 Security Misconfiguration:** Environment-specific configs; secrets managed via AWS Secrets Manager; no default credentials
- **A07 Authentication Failures:** Rate limiting on auth endpoints; account lockout after 10 failed attempts; one-time reset tokens
- **A09 Security Logging:** All auth events and admin actions logged; log retention 90 days minimum

### 12.3 Scalability

- Stateless backend: horizontal scaling via container orchestration (ECS Fargate)
- Database read replicas for reporting and analytics queries
- Redis caching for frequently-read data (course listings, CMS content) with 5-minute TTL
- Background job queue (BullMQ on Redis) for email notifications and video processing
- CDN caching for static assets and video segments (CloudFront)
- Target: support 50,000 registered users and 500 concurrent users at Phase 1 scale

### 12.4 SEO

- Next.js SSR/ISR for course detail pages (crawlable by search engines)
- Semantic HTML5 structure on all public pages
- Dynamic `<meta>` tags: title, description, Open Graph, Twitter Card per page
- Structured data (JSON-LD): Course schema on course detail pages
- Sitemap.xml auto-generated and submitted to Google Search Console
- robots.txt configured to block admin and dashboard routes
- Canonical URLs to prevent duplicate content
- Core Web Vitals compliance (LCP, CLS, FID targets met)

### 12.5 Accessibility

- WCAG 2.1 Level AA compliance
- Keyboard navigation support on all interactive elements
- ARIA labels on icons and non-text elements
- Sufficient color contrast ratios (≥ 4.5:1 for normal text)
- Focus indicators visible on all focusable elements

### 12.6 Availability & Reliability

- Target uptime: 99.9% (≤ 8.7 hours downtime per year)
- Multi-AZ PostgreSQL deployment for failover
- Automated daily database backups (retained 30 days)
- Health check endpoints monitored via CloudWatch with SNS alerts on failure
- Zero-downtime deployments using rolling updates on ECS

---

## 13. Optional Enhancements (Phase 2)

### 13.1 Payment Gateway Integration

- Integrate Stripe or Razorpay for paid course purchases
- Support one-time payments and subscription plans
- Automated invoice generation and email delivery
- Refund management interface in Admin dashboard
- Revenue analytics: MRR, ARR, revenue per course

### 13.2 Live Classes Integration

- Zoom or Google Meet API integration
- Coordinators create live session links within a schedule
- Calendar invites sent to enrolled students
- Session recordings uploaded automatically to the course content after the session

### 13.3 Discussion Forums & Comments

- Per-lesson comment threads for Q&A
- Course-level discussion forum with threads and replies
- Upvote/downvote on answers
- Trainer and admin moderation tools (pin, delete, flag)
- Notification when a reply is posted to your thread

### 13.4 Certification Generation

- Auto-generate PDF certificates upon course completion
- Certificate contains: student name, course name, completion date, trainer name, unique certificate ID
- QR code on certificate linking to a public verification page
- Admin-configurable certificate template (logo, colors, signature)
- LinkedIn "Add to Profile" deep link included in completion email

### 13.5 Advanced Features (Future Consideration)

- Waitlist management for capacity-limited schedules
- Gamification: badges, streaks, leaderboards
- Mobile app (React Native)
- AI-powered course recommendations based on student interests and history
- Multi-language / internationalization (i18n) support

---

## 14. Risks & Assumptions

### Assumptions

| # | Assumption |
|---|---|
| A1 | All users have access to a stable internet connection and a modern web browser |
| A2 | Phase 1 will not require payment processing; all courses are free during the initial launch |
| A3 | Video content volume will not exceed 5 TB in the first 6 months |
| A4 | Trainer-uploaded videos are original content; no DRM or complex rights management is required in Phase 1 |
| A5 | The platform will initially serve English-language content only |
| A6 | Admin and Coordinator accounts are created manually (no self-registration for these roles) |
| A7 | A third-party transactional email service will be used; deliverability SLAs are that service's responsibility |
| A8 | The development team has experience with the recommended tech stack |

### Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Video storage and transcoding costs exceed budget projections | Medium | High | Set file size limits; use compressed formats; monitor S3 costs with budget alerts |
| R2 | Low-quality course content from trainers damages platform reputation | High | High | Mandatory admin review before publishing; clear content guidelines; trainer onboarding materials |
| R3 | Email deliverability issues cause notifications to land in spam | Medium | Medium | Use reputable ESP (SendGrid/SES); configure SPF, DKIM, DMARC; monitor bounce rates |
| R4 | Scope creep extends Phase 1 timeline | High | Medium | Strict change control process; defer non-core features to Phase 2 backlog |
| R5 | Security vulnerability in authentication or data access | Low | Critical | Security review before launch; penetration testing; OWASP compliance checklist |
| R6 | Database performance degrades as course and user counts grow | Medium | High | Read replicas; query optimization; caching layer; load testing before launch |
| R7 | Third-party service outage (S3, SES, Zoom) disrupts platform | Low | High | Graceful degradation handling; fallback messaging; monitoring and alerting |
| R8 | Trainer adoption is low due to complex course creation UX | Medium | High | UX testing with real trainers during beta; simplified wizard-style course builder |
| R9 | GDPR / data privacy compliance requirements are underestimated | Medium | High | Engage legal counsel; implement data deletion workflows; document data processing activities |

---

*End of Document*

---

**Document Control**

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | April 14, 2026 | Product Management | Initial draft |
