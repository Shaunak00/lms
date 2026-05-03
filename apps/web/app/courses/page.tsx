import { CourseCard } from "../../components/CourseCard";
import { safeApiFetch } from "../../lib/api";
import { Course } from "../../lib/types";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function CoursesPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const category =
    typeof searchParams.category === "string" ? searchParams.category : undefined;
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const difficulty =
    typeof searchParams.difficulty === "string" ? searchParams.difficulty : undefined;
  const price = typeof searchParams.price === "string" ? searchParams.price : undefined;

  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (search) query.set("search", search);
  if (difficulty) query.set("difficulty", difficulty);
  if (price) query.set("price", price);

  const courses = await safeApiFetch<Course[]>(
    `/courses${query.size ? `?${query.toString()}` : ""}`,
    [],
    { cache: "no-store" }
  );

  return (
    <main className="shell">
      <section className="split-page">
        <aside className="filter-panel">
          <div className="form-stack">
            <div>
              <div className="eyebrow">Catalog</div>
              <h1 className="page-title catalog-title">
                Course Finder
              </h1>
              <p className="muted">Filter by capability, difficulty, and free-vs-paid availability.</p>
            </div>

            <form className="form-stack" action="/courses" method="get">
              <input className="control" defaultValue={search} name="search" placeholder="Search courses" />
              <select className="select" defaultValue={category ?? ""} name="category">
                <option value="">All categories</option>
                <option value="ml">Machine Learning</option>
                <option value="dl">Deep Learning</option>
                <option value="nlp">Natural Language Processing</option>
                <option value="cv">Computer Vision</option>
                <option value="data_science">Data Science & Analytics</option>
                <option value="mlops">MLOps & Deployment</option>
                <option value="ai_ethics">AI Ethics & Governance</option>
                <option value="gen_ai">Generative AI & LLMs</option>
              </select>
              <select className="select" defaultValue={difficulty ?? ""} name="difficulty">
                <option value="">All levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              <select className="select" defaultValue={price ?? ""} name="price">
                <option value="">All pricing</option>
                <option value="free">Free</option>
                <option value="paid">Paid</option>
              </select>
              <button className="button" type="submit">
                Apply Filters
              </button>
            </form>
          </div>
        </aside>

        <section>
          <div className="section-head">
            <div>
              <h2>Published Courses</h2>
              <p>{courses.length} courses available in the Phase 1 catalog.</p>
            </div>
          </div>
          {courses.length ? (
            <div className="course-grid">
              {courses.map((course) => (
                <CourseCard course={course} key={course.id} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No results found</h3>
              <p>Try clearing filters or switching to a broader category.</p>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
