import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkLessonCompleteButton } from "../../../../../components/DashboardActions";
import { safeApiFetch } from "../../../../../lib/api";
import { requireSession } from "../../../../../lib/session";
import { EnrollmentDetail } from "../../../../../lib/types";

export default async function StudentCourseDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireSession("student");
  const { id } = await params;
  const resolvedSearchParams = await searchParams;

  const enrollments = await safeApiFetch<Array<{ id: string; course: { id: string } }>>(
    "/enrollments",
    [],
    { authenticated: true }
  );
  const enrollment = enrollments.find((item) => item.course.id === id);

  if (!enrollment) {
    notFound();
  }

  const detail = await safeApiFetch<EnrollmentDetail | null>(`/enrollments/${enrollment.id}`, null, {
    authenticated: true
  });

  if (!detail) {
    notFound();
  }

  const selectedModuleId =
    typeof resolvedSearchParams.module === "string"
      ? resolvedSearchParams.module
      : detail.course.modules[0]?.id;
  const selectedModule =
    detail.course.modules.find((module) => module.id === selectedModuleId) ?? detail.course.modules[0];
  const selectedLessonId =
    typeof resolvedSearchParams.lesson === "string"
      ? resolvedSearchParams.lesson
      : selectedModule?.lessons[0]?.id;
  const selectedLesson =
    selectedModule?.lessons.find((lesson) => lesson.id === selectedLessonId) ??
    selectedModule?.lessons[0];
  const selectedLessonProgress = selectedLesson
    ? detail.progress.find((item) => item.lessonId === selectedLesson.id)
    : null;

  return (
    <main className="shell">
      <div className="detail-layout">
        <section className="detail-main">
          <div className="breadcrumb">Dashboard / Student / {detail.course.title}</div>
          <h1 className="page-title detail-title">{detail.course.title}</h1>
          <p className="lead">Continue your enrolled course from the student workspace.</p>

          <section className="section section-tight">
            <div className="section-head">
              <div>
                <h2>Learning Path</h2>
                <p>Open a module, move lesson by lesson, and track completion from one place.</p>
              </div>
            </div>
            <div className="card form-stack">
              <div className="grid grid-3">
                {detail.course.modules.map((module) => (
                  <Link
                    className={`card module-nav-card${module.id === selectedModule?.id ? " active" : ""}`}
                    href={`/dashboard/student/courses/${detail.course.id}?module=${module.id}`}
                    key={module.id}
                  >
                    <div className="form-stack">
                      <strong>{module.title}</strong>
                      <span className="muted">{module.lessons.length} lessons</span>
                    </div>
                  </Link>
                ))}
              </div>

              {selectedModule ? (
                <div className="form-stack">
                  <div className="section-head">
                    <div>
                      <h3>{selectedModule.title}</h3>
                      <p>Choose a lesson inside this module.</p>
                    </div>
                  </div>
                  <div className="grid">
                    {selectedModule.lessons.map((lesson) => {
                      const lessonProgress = detail.progress.find((item) => item.lessonId === lesson.id);

                      return (
                        <Link
                          className={`card lesson-nav-card${lesson.id === selectedLesson?.id ? " active" : ""}`}
                          href={`/dashboard/student/courses/${detail.course.id}?module=${selectedModule.id}&lesson=${lesson.id}`}
                          key={lesson.id}
                        >
                          <div className="meta">
                            <strong>{lesson.title}</strong>
                            <span>{lessonProgress?.completed ? "Completed" : "Pending"}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {selectedModule && selectedLesson ? (
                <div className="card lesson-focus-card">
                  <div className="form-stack">
                    <div className="meta">
                      <span className="pill">{selectedModule.title}</span>
                      <span className="tag">
                        {selectedLessonProgress?.completed ? "Completed" : "Pending"}
                      </span>
                    </div>
                    <div>
                      <h3 className="syllabus-title">{selectedLesson.title}</h3>
                      <p className="muted">
                        Lesson materials now render directly inside the enrolled course flow.
                      </p>
                    </div>
                    <div className="form-stack">
                      {selectedLesson.contents.length ? (
                        selectedLesson.contents.map((content) => (
                          <div className="card lesson-content-card" key={content.id}>
                            <div className="form-stack">
                              <div className="meta">
                                <strong>{content.title || content.contentType}</strong>
                                <span className="tag">{content.contentType}</span>
                              </div>
                              {content.durationSeconds ? (
                                <span className="muted">
                                  {Math.round(content.durationSeconds / 60)} min
                                </span>
                              ) : null}
                              {content.contentUrl ? (
                                <a
                                  className="button-secondary"
                                  href={content.contentUrl}
                                  rel="noreferrer"
                                  target="_blank"
                                >
                                  Open resource
                                </a>
                              ) : null}
                              {content.contentData ? (
                                <pre className="lesson-content-data">{content.contentData}</pre>
                              ) : null}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="status-message">
                          No lesson resource has been attached yet for this lesson.
                        </div>
                      )}
                    </div>
                    {!selectedLessonProgress?.completed ? (
                      <MarkLessonCompleteButton
                        enrollmentId={detail.id}
                        lessonId={selectedLesson.id}
                      />
                    ) : (
                      <div className="status-message">This lesson is already marked complete.</div>
                    )}
                  </div>
                </div>
              ) : null}

              <div>
                <h3>Full Outline</h3>
              </div>
              {detail.course.modules.map((module) => (
                <div className="syllabus-module" key={module.id}>
                  <h3 className="syllabus-title">{module.title}</h3>
                  {module.lessons.map((lesson) => {
                    const lessonProgress = detail.progress.find((item) => item.lessonId === lesson.id);

                    return (
                      <div className="lesson-row" key={lesson.id}>
                        <div>
                          <strong>{lesson.title}</strong>
                          <div className="muted">
                            {lessonProgress?.completed ? "Completed" : "Pending"}
                          </div>
                        </div>
                        <div className="tag-row">
                          <span className="tag">
                            {lessonProgress?.completed ? "Done" : "To do"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </section>
        </section>

        <aside className="detail-sidebar">
          <div className="form-stack">
            <h3 className="detail-price">Course Actions</h3>
            <Link className="button-secondary" href="/dashboard/student">
              Back to dashboard
            </Link>
            <div className="card">
              <h4 className="no-top-margin">Progress</h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${detail.progressPercent}%` }} />
              </div>
              <p className="faq-copy muted">{detail.progressPercent}% completed</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
