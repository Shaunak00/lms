import Link from "next/link";
import { DashboardSidebar } from "../../../components/DashboardSidebar";
import { MarkLessonCompleteButton } from "../../../components/DashboardActions";
import { SessionBanner } from "../../../components/SessionBanner";
import { safeApiFetch } from "../../../lib/api";
import { requireSession } from "../../../lib/session";
import { Enrollment, EnrollmentDetail } from "../../../lib/types";

const navItems = [
  { href: "/dashboard/student", label: "My Courses" },
  { href: "/dashboard/student#progress", label: "Progress" },
  { href: "/dashboard/student#certificates", label: "Certificates" },
  { href: "/dashboard/student#profile", label: "Profile" }
];

export default async function StudentDashboardPage() {
  await requireSession("student");

  const enrollments = await safeApiFetch<Enrollment[]>("/enrollments", [], {
    authenticated: true
  });
  const firstEnrollment =
    enrollments.length > 0
      ? await safeApiFetch<EnrollmentDetail | null>(`/enrollments/${enrollments[0].id}`, null, {
          authenticated: true
        })
      : null;

  return (
    <main className="shell">
      <div className="dashboard-layout">
        <DashboardSidebar
          activeHref="/dashboard/student"
          items={navItems}
          subtitle="Track enrolled courses, progress, and certificate readiness."
          title="Student Dashboard"
        />
        <section className="form-stack">
          <SessionBanner label="Student dashboard actions are wired to the backend enrollment API." />
          <div className="section-head">
            <div>
              <h2>My Courses</h2>
              <p>Progress-aware view of the student learning experience.</p>
            </div>
          </div>
          <div className="grid grid-3">
            {enrollments.map((enrollment) => (
              <Link className="card student-course-link" href={`/dashboard/student/courses/${enrollment.course.id}`} key={enrollment.id}>
                <article>
                  <img alt={enrollment.course.title} className="student-course-image" src={enrollment.course.thumbnailUrl} />
                  <div className="form-stack student-course-body">
                    <div>
                      <strong>{enrollment.course.title}</strong>
                      <div className="muted">{enrollment.course.trainerNames.join(", ")}</div>
                    </div>
                    <div>
                      <div className="meta">
                        <span>Progress</span>
                        <strong>{enrollment.progressPercent}%</strong>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${enrollment.progressPercent}%` }} />
                      </div>
                    </div>
                    <div className="meta">
                      <span>{enrollment.course.durationHours} hours</span>
                      <span>{new Date(enrollment.enrolledAt).toLocaleDateString()}</span>
                    </div>
                    <span className="student-course-cta">Open course</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {firstEnrollment ? (
            <div className="dashboard-panel">
              <div className="section-head">
                <div>
                  <h3>Resume Learning</h3>
                  <p>Lesson completion now posts to the backend for the seeded enrollment.</p>
                </div>
              </div>
              <div className="grid grid-3">
                {firstEnrollment.course.modules.flatMap((module) =>
                  module.lessons.map((lesson) => {
                    const lessonProgress = firstEnrollment.progress.find(
                      (item) => item.lessonId === lesson.id
                    );
                    return (
                      <div className="card" key={lesson.id}>
                        <div className="form-stack">
                          <div>
                            <strong>{lesson.title}</strong>
                            <div className="muted">{module.title}</div>
                          </div>
                          <span className="tag">
                            {lessonProgress?.completed ? "Completed" : "Pending"}
                          </span>
                          {!lessonProgress?.completed ? (
                            <MarkLessonCompleteButton
                              enrollmentId={firstEnrollment.id}
                              lessonId={lesson.id}
                            />
                          ) : null}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          ) : null}

          <div className="dashboard-panel" id="progress">
            <div className="section-head">
              <div>
                <h3>Progress Breakdown</h3>
                <p>Completion bar per enrollment, ready for lesson-level drill-down.</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Progress</th>
                    <th>Status</th>
                    <th>Completion</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.map((enrollment) => (
                    <tr key={enrollment.id}>
                      <td>{enrollment.course.title}</td>
                      <td>{enrollment.progressPercent}%</td>
                      <td>{enrollment.progressPercent === 100 ? "Complete" : "In Progress"}</td>
                      <td>
                        {enrollment.completedAt
                          ? new Date(enrollment.completedAt).toLocaleDateString()
                          : "Pending"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
