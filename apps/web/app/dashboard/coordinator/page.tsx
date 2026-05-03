import { DashboardSidebar } from "../../../components/DashboardSidebar";
import { CreateScheduleForm } from "../../../components/DashboardForms";
import { SessionBanner } from "../../../components/SessionBanner";
import { safeApiFetch } from "../../../lib/api";
import { requireSession } from "../../../lib/session";
import { Course } from "../../../lib/types";

const navItems = [
  { href: "/dashboard/coordinator", label: "Schedules" },
  { href: "/dashboard/coordinator#assignments", label: "Trainer Assignment" },
  { href: "/dashboard/coordinator#enrollment", label: "Enrollment Overview" },
  { href: "/dashboard/coordinator#calendar", label: "Calendar" }
];

type Schedule = {
  id: string;
  startDate: string;
  endDate: string;
  status: string;
  sessionDays: string[];
  sessionTime?: string | null;
  maxEnrollment?: number | null;
  enrolledCount: number;
  trainerNames: string[];
  course: {
    title: string;
  };
};

export default async function CoordinatorDashboardPage() {
  await requireSession("coordinator");

  const [schedules, courses] = await Promise.all([
    safeApiFetch<Schedule[]>("/schedules", [], {
      authenticated: true
    }),
    safeApiFetch<Course[]>("/courses", [], {
      authenticated: true
    })
  ]);

  return (
    <main className="shell">
      <div className="dashboard-layout">
        <DashboardSidebar
          activeHref="/dashboard/coordinator"
          items={navItems}
          subtitle="Manage schedules, trainer allocation, and cohort capacity."
          title="Coordinator Dashboard"
        />
        <section className="form-stack">
          <SessionBanner label="Coordinator schedule and enrollment metrics are backend-driven." />
          <div className="metrics">
            <div className="metric-card">
              <span className="muted">Active Courses</span>
              <strong>{schedules.length}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">Upcoming</span>
              <strong>{schedules.filter((item) => item.status === "upcoming").length}</strong>
            </div>
            <div className="metric-card">
              <span className="muted">Near Capacity</span>
              <strong>
                {
                  schedules.filter(
                    (item) =>
                      item.maxEnrollment && item.enrolledCount / item.maxEnrollment >= 0.75
                  ).length
                }
              </strong>
            </div>
            <div className="metric-card">
              <span className="muted">Total Enrollments</span>
              <strong>{schedules.reduce((sum, item) => sum + item.enrolledCount, 0)}</strong>
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="section-head">
              <div>
                <h2>Schedules</h2>
                <p>Coordinator view across course date ranges, capacity, and assigned trainers.</p>
              </div>
            </div>
            <CreateScheduleForm
              courses={courses.map((course) => ({
                id: course.id,
                title: course.title
              }))}
            />
          </div>

          <div className="dashboard-panel">
            <div className="section-head">
              <div>
                <h2>Scheduled Cohorts</h2>
                <p>Current published and created schedules.</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Dates</th>
                    <th>Schedule</th>
                    <th>Trainers</th>
                    <th>Enrollment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.map((schedule) => (
                    <tr key={schedule.id}>
                      <td>{schedule.course.title}</td>
                      <td>
                        {new Date(schedule.startDate).toLocaleDateString()} -{" "}
                        {new Date(schedule.endDate).toLocaleDateString()}
                      </td>
                      <td>
                        {schedule.sessionDays.join(", ")}
                        {schedule.sessionTime ? ` | ${schedule.sessionTime}` : ""}
                      </td>
                      <td>{schedule.trainerNames.join(", ")}</td>
                      <td>
                        {schedule.enrolledCount}
                        {schedule.maxEnrollment ? ` / ${schedule.maxEnrollment}` : ""}
                      </td>
                      <td>{schedule.status}</td>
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
