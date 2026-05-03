import { DashboardSidebar } from "../../../components/DashboardSidebar";
import { TrainerCourseActions } from "../../../components/DashboardActions";
import {
  CreateCourseForm,
  CreateLessonForm,
  CreateModuleForm
} from "../../../components/DashboardForms";
import { SessionBanner } from "../../../components/SessionBanner";
import { safeApiFetch } from "../../../lib/api";
import { requireSession } from "../../../lib/session";
import { Course } from "../../../lib/types";

const navItems = [
  { href: "/dashboard/trainer", label: "My Courses" },
  { href: "/dashboard/trainer#create", label: "Create Course" },
  { href: "/dashboard/trainer#students", label: "Student Progress" },
  { href: "/dashboard/trainer#profile", label: "Profile" }
];

export default async function TrainerDashboardPage() {
  await requireSession("trainer");

  const courses = await safeApiFetch<Course[]>("/courses/my", [], {
    authenticated: true
  });
  const courseModules = await Promise.all(
    courses.map(async (course) => ({
      courseId: course.id,
      modules: await safeApiFetch<
        Array<{ id: string; title: string; orderIndex: number; lessons: Array<{ id: string; title: string }> }>
      >(`/courses/${course.id}/modules`, [], {
        authenticated: true
      })
    }))
  );
  const modulesByCourse = Object.fromEntries(
    courseModules.map((entry) => [entry.courseId, entry.modules])
  ) as Record<string, Array<{ id: string; title: string; orderIndex: number; lessons: Array<{ id: string; title: string }> }>>;

  return (
    <main className="shell">
      <div className="dashboard-layout">
        <DashboardSidebar
          activeHref="/dashboard/trainer"
          items={navItems}
          subtitle="Create, revise, submit, and monitor AI courses."
          title="Trainer Dashboard"
        />
        <section className="form-stack">
          <SessionBanner label="Trainer dashboard is reading live course data from the backend." />
          <div className="metrics">
            <div className="metric-card">
              <span className="muted">Courses</span>
              <strong>{courses.length}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">Published</span>
              <strong>{courses.filter((course) => course.status === "published").length}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">In Review</span>
              <strong>{courses.filter((course) => course.status === "in_review").length}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">Enrollments</span>
              <strong>{courses.reduce((sum, course) => sum + course.enrollmentCount, 0)}</strong>
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="section-head">
              <div>
                <h2>My Courses</h2>
                <p>Table view aligned with the PRD trainer workflow.</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Enrollments</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.id}>
                      <td>{course.title}</td>
                      <td>{course.statusLabel}</td>
                      <td>{course.enrollmentCount}</td>
                      <td>{course.averageRating.toFixed(1)}</td>
                      <td>
                        <TrainerCourseActions courseId={course.id} status={course.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dashboard-panel" id="students">
            <div className="section-head">
              <div>
                <h3>Content Builder</h3>
                <p>Manage draft structure by adding modules and lessons directly from the trainer workspace.</p>
              </div>
            </div>
            <div className="grid">
              {courses.map((course) => (
                <div className="card" key={course.id}>
                  <div className="form-stack">
                    <div className="meta">
                      <strong>{course.title}</strong>
                      <span>{course.statusLabel}</span>
                    </div>
                    <CreateModuleForm courseId={course.id} />
                    <div className="grid">
                      {(modulesByCourse[course.id] ?? []).map((module) => (
                        <div className="card" key={module.id}>
                          <div className="form-stack">
                            <div className="meta">
                              <strong>{module.title}</strong>
                              <span>{module.lessons.length} lessons</span>
                            </div>
                            <div className="bullet-list">
                              {module.lessons.map((lesson) => (
                                <span key={lesson.id}>{lesson.title}</span>
                              ))}
                            </div>
                            <CreateLessonForm moduleId={module.id} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel" id="create">
            <div className="section-head">
              <div>
                <h3>Create / Edit Course</h3>
                <p>Create a draft course through the backend API, then extend it with modules and lessons.</p>
              </div>
            </div>
            <CreateCourseForm />
          </div>
        </section>
      </div>
    </main>
  );
}
