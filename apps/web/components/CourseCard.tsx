import Link from "next/link";
import { Course } from "../lib/types";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card course-card">
      <img src={course.thumbnailUrl} alt={course.title} />
      <div className="course-card-body form-stack">
        <div className="meta">
          <div className="pill-row">
            <span className="pill">{course.categoryLabel}</span>
            <span className="tag">{course.difficultyLabel}</span>
          </div>
          <span className="tag">{course.price > 0 ? `$${course.price}` : "Free"}</span>
        </div>
        <div>
          <h3 className="course-card-title">{course.title}</h3>
          <p className="muted course-card-copy">
            {course.description.slice(0, 120)}...
          </p>
        </div>
        <div className="meta">
          <span>{course.trainerNames.join(", ")}</span>
          <span>{course.durationHours}h program</span>
        </div>
        <div className="meta">
          <span>{course.moduleCount} modules</span>
          <span>{course.averageRating.toFixed(1)} rating</span>
        </div>
        <div className="tag-row">
          {course.tags.slice(0, 3).map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <Link className="button-secondary" href={`/courses/${course.id}`}>
          View Syllabus
        </Link>
      </div>
    </article>
  );
}
