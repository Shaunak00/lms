import Link from "next/link";
import { safeApiFetch } from "../../../lib/api";
import { Course } from "../../../lib/types";

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = await safeApiFetch<Course | null>(`/courses/${id}`, null);

  if (!course) {
    return (
      <main className="shell">
        <div className="empty-state empty-state-spaced">
          <h2>Course not found</h2>
          <p>The requested course is unavailable or has not been published yet.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="shell">
      <div className="detail-layout">
        <section className="detail-main">
          <div className="breadcrumb">Home / {course.categoryLabel} / {course.title}</div>
          <h1 className="page-title detail-title">
            {course.title}
          </h1>
          <p className="lead">{course.description}</p>
          <div className="pill-row detail-pills">
            <span className="pill">{course.difficultyLabel}</span>
            <span className="tag">{course.durationHours} hours</span>
            <span className="tag">{course.averageRating.toFixed(1)} average rating</span>
            <span className="tag">{course.reviewCount} reviews</span>
          </div>
          <div className="card media-card">
            <img src={course.thumbnailUrl} alt={course.title} />
          </div>

          <section className="section section-tight">
            <div className="section-head">
              <div>
                <h2>Syllabus</h2>
                <p>
                  {course.moduleCount} modules and {course.lessonCount} lessons structured for progressive learning.
                </p>
              </div>
            </div>
            <div className="card">
              {course.modules?.map((module) => (
                <div className="syllabus-module" key={module.id}>
                  <h3 className="syllabus-title">{module.title}</h3>
                  {module.lessons.map((lesson) => (
                    <div className="lesson-row" key={lesson.id}>
                      <div>
                        <strong>{lesson.title}</strong>
                        <div className="muted">
                          {lesson.contents.map((content) => content.contentType).join(", ")}
                        </div>
                      </div>
                      <div className="tag-row">
                        {lesson.isPreview ? <span className="badge">Preview</span> : null}
                        {lesson.contents[0]?.durationSeconds ? (
                          <span className="tag">{Math.round(lesson.contents[0].durationSeconds / 60)} min</span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="section section-tight">
            <div className="section-head">
              <div>
                <h2>Student Reviews</h2>
                <p>Role-based review submission is enforced server-side.</p>
              </div>
            </div>
            <div className="grid">
              {course.reviews?.map((review) => (
                <article className="card" key={review.id}>
                  <div className="meta">
                    <strong>{review.studentName}</strong>
                    <span>{review.rating}/5</span>
                  </div>
                  <p className="review-copy">{review.comment}</p>
                </article>
              ))}
            </div>
          </section>
        </section>

        <aside className="detail-sidebar">
          <div className="form-stack">
            <h3 className="detail-price">{course.price > 0 ? `$${course.price}` : "Free access"}</h3>
            <Link className="button" href="/dashboard/student">
              Enroll Now
            </Link>
            <Link className="button-secondary" href="/auth/login">
              Sign in to continue
            </Link>
            <div className="card">
              <h4 className="no-top-margin">What you&apos;ll learn</h4>
              <div className="bullet-list">
                {course.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <div className="card">
              <h4 className="no-top-margin">Trainer</h4>
              {course.trainerBios.map((trainer) => (
                <div className="form-stack" key={trainer.id}>
                  <strong>{trainer.name}</strong>
                  <span className="muted">{trainer.bio}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <h4 className="no-top-margin">Upcoming sessions</h4>
              <div className="form-stack">
                {course.schedules?.length ? (
                  course.schedules.map((schedule) => (
                    <div key={schedule.id}>
                      <strong>{new Date(schedule.startDate).toLocaleDateString()}</strong>
                      <div className="muted">
                        Ends {new Date(schedule.endDate).toLocaleDateString()}
                        {schedule.sessionTime ? ` | ${schedule.sessionTime}` : ""}
                      </div>
                    </div>
                  ))
                ) : (
                  <span className="muted">No scheduled cohort is currently attached.</span>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
