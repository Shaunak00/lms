import { DashboardSidebar } from "../../../components/DashboardSidebar";
import {
  AdminCourseModerationActions,
  BroadcastForm,
  UserStatusActions
} from "../../../components/DashboardActions";
import { CmsEditor } from "../../../components/DashboardForms";
import { SessionBanner } from "../../../components/SessionBanner";
import { safeApiFetch } from "../../../lib/api";
import { requireSession } from "../../../lib/session";
import { Course, UserProfile } from "../../../lib/types";

const navItems = [
  { href: "/dashboard/admin", label: "Overview" },
  { href: "/dashboard/admin#users", label: "Users" },
  { href: "/dashboard/admin#courses", label: "Courses" },
  { href: "/dashboard/admin#cms", label: "CMS" },
  { href: "/dashboard/admin#settings", label: "Settings" }
];

type Overview = {
  totalUsers: number;
  activeUsers: number;
  newRegistrationsThisWeek: number;
  totalCourses: number;
  publishedCourses: number;
  pendingReview: number;
  totalEnrollments: number;
  completions: number;
  completionRate: number;
};

export default async function AdminDashboardPage() {
  await requireSession("admin");

  const [overview, users, topCourses, courses, cms] = await Promise.all([
    safeApiFetch<Overview>(
      "/admin/analytics/overview",
      {
        totalUsers: 0,
        activeUsers: 0,
        newRegistrationsThisWeek: 0,
        totalCourses: 0,
        publishedCourses: 0,
        pendingReview: 0,
        totalEnrollments: 0,
        completions: 0,
        completionRate: 0
      },
      { authenticated: true }
    ),
    safeApiFetch<UserProfile[]>("/users", [], {
      authenticated: true
    }),
    safeApiFetch<Array<{ id: string; title: string; enrollments: number }>>(
      "/admin/analytics/courses/top",
      [],
      { authenticated: true }
    ),
    safeApiFetch<Course[]>("/admin/courses", [], {
      authenticated: true
    }),
    safeApiFetch<Record<string, string>>("/cms/content", {}, {
      authenticated: true
    })
  ]);

  return (
    <main className="shell">
      <div className="dashboard-layout">
        <DashboardSidebar
          activeHref="/dashboard/admin"
          items={navItems}
          subtitle="Moderate content, manage accounts, and monitor platform health."
          title="Admin Dashboard"
        />
        <section className="form-stack">
          <SessionBanner label="Admin analytics and user management are backed by the Express API." />
          <div className="metrics">
            <div className="metric-card">
              <span className="muted">Users</span>
              <strong>{overview.totalUsers}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">Active (30d)</span>
              <strong>{overview.activeUsers}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">Courses</span>
              <strong>{overview.totalCourses}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">Completion rate</span>
              <strong>{overview.completionRate}%</strong>
            </div>
          </div>

          <div className="grid grid-3">
            <div className="dashboard-panel">
              <h3>Content Pipeline</h3>
              <p className="muted">Published: {overview.publishedCourses}</p>
              <p className="muted">Pending review: {overview.pendingReview}</p>
              <p className="muted">New registrations this week: {overview.newRegistrationsThisWeek}</p>
            </div>
            <div className="dashboard-panel">
              <h3>Enrollments</h3>
              <p className="muted">Total: {overview.totalEnrollments}</p>
              <p className="muted">Completions: {overview.completions}</p>
            </div>
            <div className="dashboard-panel">
              <h3>Top Courses</h3>
              <div className="form-stack">
                {topCourses.map((course) => (
                  <div className="meta" key={course.id}>
                    <span>{course.title}</span>
                    <strong>{course.enrollments}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="dashboard-panel" id="users">
            <div className="section-head">
              <div>
                <h2>User Management</h2>
                <p>Admin-only view for role, status, and lifecycle controls.</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Login</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <div className="form-stack">
                          <span>{user.status}</span>
                          <UserStatusActions
                            role={user.role}
                            status={user.status}
                            userId={user.id}
                            userName={user.name}
                          />
                        </div>
                      </td>
                      <td>
                        {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleDateString() : "Never"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dashboard-panel" id="courses">
            <div className="section-head">
              <div>
                <h2>Course Moderation</h2>
                <p>Approve, reject, feature, or archive courses without leaving the admin workspace.</p>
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
                    <div className="meta">
                      <span>{course.trainerNames.join(", ") || "No trainers"}</span>
                      <span>{course.enrollmentCount} enrollments</span>
                    </div>
                    {course.rejectionFeedback ? (
                      <div className="status-message error">{course.rejectionFeedback}</div>
                    ) : null}
                    <AdminCourseModerationActions
                      courseId={course.id}
                      isFeatured={course.isFeatured}
                      status={course.status}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel" id="cms">
            <div className="section-head">
              <div>
                <h2>CMS Editor</h2>
                <p>Update homepage hero content directly through the CMS API.</p>
              </div>
            </div>
            <CmsEditor
              initialHeroSubtitle={String(cms.hero_subtitle ?? "")}
              initialHeroTitle={String(cms.hero_title ?? "")}
            />
          </div>

          <div className="dashboard-panel">
            <div className="section-head">
              <div>
                <h2>Announcements</h2>
                <p>Broadcast a platform-wide notification through the admin API.</p>
              </div>
            </div>
            <BroadcastForm />
          </div>
        </section>
      </div>
    </main>
  );
}
