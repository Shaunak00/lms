import Link from "next/link";
import { CourseCard } from "../components/CourseCard";
import { safeApiFetch } from "../lib/api";
import { CmsContent, Course } from "../lib/types";

const fallbackCms = {
  hero_title: "Learn AI. Build the Future.",
  hero_subtitle:
    "Structured AI courses, guided cohorts, and production-grade learning operations in one platform.",
  hero_cta: "Explore Courses"
};

const categories = [
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Data Science & Analytics",
  "MLOps & Deployment",
  "AI Ethics & Governance",
  "Generative AI & LLMs"
];

type HomeCmsPayload = {
  content: CmsContent;
  testimonials: Array<{
    id: string;
    studentName: string;
    courseName: string;
    quote: string;
    avatarUrl?: string;
  }>;
  faqs: Array<{ id: string; question: string; answer: string }>;
};

export default async function HomePage() {
  const [homeCms, featuredCourses] = await Promise.all([
    safeApiFetch<HomeCmsPayload>(
      "/cms/home",
      { content: fallbackCms, testimonials: [], faqs: [] },
      { cache: "no-store" }
    ),
    safeApiFetch<Course[]>("/courses?featured=true", [])
  ]);
  const cms = homeCms.content;
  const testimonials = homeCms.testimonials;
  const faqs = homeCms.faqs;

  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">Phase 1 learning platform</div>
          <h1>{String(cms.hero_title ?? fallbackCms.hero_title)}</h1>
          <p>{String(cms.hero_subtitle ?? fallbackCms.hero_subtitle)}</p>
          <div className="hero-actions">
            <Link className="button" href="/courses">
              {String(cms.hero_cta ?? fallbackCms.hero_cta)}
            </Link>
            <Link className="button-secondary" href="/auth/register">
              Start Learning
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>Guided cohorts</strong>
              <span>Learning, scheduling, and review workflows stay coordinated behind a single platform layer.</span>
            </div>
            <div className="stat">
              <strong>8 tracks</strong>
              <span>From machine learning foundations to production-grade generative AI systems.</span>
            </div>
            <div className="stat">
              <strong>MVP depth</strong>
              <span>Authentication, enrollment, scheduling, CMS, and operational analytics.</span>
            </div>
          </div>
        </div>
        <aside className="hero-panel">
          <div className="form-stack">
            <div className="eyebrow hero-panel-intro">Platform snapshot</div>
            <h2 className="hero-panel-title">An AI academy UI that looks like a product, not an internal prototype.</h2>
            <p className="hero-panel-lead">
              Structured discovery, role-aware backoffice workflows, and learning operations live
              in one coherent interface.
            </p>
          </div>
          <div className="hero-panel-grid">
            <div className="mini-card">
              <strong>Enrollment visibility</strong>
              <p className="flush-paragraph">Dashboards expose course, cohort, and learner progress without context switching.</p>
            </div>
            <div className="mini-card">
              <strong>Review workflow</strong>
              <p className="flush-paragraph">Published edits can return to moderation so content quality stays controlled.</p>
            </div>
            <div className="mini-card">
              <strong>CMS ready</strong>
              <p className="flush-paragraph">Homepage copy, FAQs, and testimonials remain editable through admin tooling.</p>
            </div>
            <div className="mini-card">
              <strong>Scaffold with intent</strong>
              <p className="flush-paragraph">The current foundation is already shaped for hardening on Supabase-backed infrastructure.</p>
            </div>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Featured Courses</h2>
            <p>Editorially surfaced programs with enough context to feel trustworthy before click-through.</p>
          </div>
          <Link className="button-secondary" href="/courses">
            Browse catalog
          </Link>
        </div>
        <div className="grid grid-3">
          {featuredCourses.map((course) => (
            <CourseCard course={course} key={course.id} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Explore Categories</h2>
            <p>Navigate by capability area instead of scrolling through a flat course dump.</p>
          </div>
        </div>
        <div className="grid grid-4">
          {categories.map((category) => (
            <Link className="card" href={`/courses?category=${encodeURIComponent(category)}`} key={category}>
              <div className="form-stack">
                <span className="eyebrow">Track</span>
                <strong style={{ fontSize: "1.1rem" }}>{category}</strong>
                <span className="muted">Curated paths, stronger discoverability, and clearer learner intent.</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>What Learners Say</h2>
            <p>Public social proof is driven from CMS content, not hard-coded marketing filler.</p>
          </div>
        </div>
        <div className="grid grid-3">
          {testimonials.map((item) => (
            <article className="card" key={item.id}>
              <div className="form-stack">
                <div className="meta">
                  <strong>{item.studentName}</strong>
                  <span>{item.courseName}</span>
                </div>
                <p style={{ margin: 0, lineHeight: 1.7 }}>&ldquo;{item.quote}&rdquo;</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Frequently Asked Questions</h2>
            <p>Common onboarding and policy answers stay editable as content, not static code.</p>
          </div>
        </div>
        <div className="grid">
          {faqs.map((faq) => (
            <article className="card" key={faq.id}>
              <h3 style={{ marginTop: 0 }}>{faq.question}</h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
