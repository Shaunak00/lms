"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { getApiBaseUrl } from "../lib/api-base";

async function send(path: string, init?: RequestInit) {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    },
    ...init
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.error?.message ?? "Request failed");
  }
  return payload?.data;
}

export function CreateCourseForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("gen_ai");
  const [difficulty, setDifficulty] = useState("intermediate");
  const [durationHours, setDurationHours] = useState("8");
  const [thumbnailUrl, setThumbnailUrl] = useState(
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
  );
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const data = await send("/courses", {
        method: "POST",
        body: JSON.stringify({
          title,
          description,
          category,
          difficulty,
          durationHours: Number(durationHours),
          price: 0,
          thumbnailUrl,
          tags: ["ai", "phase-1"]
        })
      });
      setStatus(`Draft created: ${data.title}`);
      setTitle("");
      setDescription("");
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Course creation failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input className="control" onChange={(event) => setTitle(event.target.value)} placeholder="Course title" value={title} />
      <textarea className="textarea" onChange={(event) => setDescription(event.target.value)} placeholder="Course description" value={description} />
      <div className="grid grid-3">
        <select className="select" onChange={(event) => setCategory(event.target.value)} value={category}>
          <option value="ml">Machine Learning</option>
          <option value="dl">Deep Learning</option>
          <option value="nlp">NLP</option>
          <option value="cv">Computer Vision</option>
          <option value="data_science">Data Science</option>
          <option value="mlops">MLOps</option>
          <option value="ai_ethics">AI Ethics</option>
          <option value="gen_ai">GenAI</option>
        </select>
        <select className="select" onChange={(event) => setDifficulty(event.target.value)} value={difficulty}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        <input className="control" onChange={(event) => setDurationHours(event.target.value)} placeholder="Duration hours" value={durationHours} />
      </div>
      <input className="control" onChange={(event) => setThumbnailUrl(event.target.value)} placeholder="Thumbnail URL" value={thumbnailUrl} />
      <button className="button" disabled={submitting} type="submit">
        {submitting ? "Creating..." : "Create Draft Course"}
      </button>
      {status ? <span className="muted">{status}</span> : null}
    </form>
  );
}

export function CreateScheduleForm({ courses }: { courses: Array<{ id: string; title: string }> }) {
  const router = useRouter();
  const [courseId, setCourseId] = useState(courses[0]?.id ?? "");
  const [startDate, setStartDate] = useState("2026-06-01");
  const [endDate, setEndDate] = useState("2026-07-01");
  const [sessionTime, setSessionTime] = useState("18:30");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const data = await send("/schedules", {
        method: "POST",
        body: JSON.stringify({
          courseId,
          startDate,
          endDate,
          sessionDays: ["Tuesday", "Thursday"],
          sessionTime,
          maxEnrollment: 30
        })
      });
      setStatus(`Schedule created for course ${data.courseId}`);
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Schedule creation failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <select className="select" onChange={(event) => setCourseId(event.target.value)} value={courseId}>
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.title}
          </option>
        ))}
      </select>
      <div className="grid grid-3">
        <input className="control" onChange={(event) => setStartDate(event.target.value)} type="date" value={startDate} />
        <input className="control" onChange={(event) => setEndDate(event.target.value)} type="date" value={endDate} />
        <input className="control" onChange={(event) => setSessionTime(event.target.value)} placeholder="18:30" value={sessionTime} />
      </div>
      <button className="button" disabled={submitting || !courseId} type="submit">
        {submitting ? "Creating..." : "Create Schedule"}
      </button>
      {status ? <span className="muted">{status}</span> : null}
    </form>
  );
}

export function CmsEditor({
  initialHeroTitle,
  initialHeroSubtitle
}: {
  initialHeroTitle: string;
  initialHeroSubtitle: string;
}) {
  const router = useRouter();
  const [heroTitle, setHeroTitle] = useState(initialHeroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(initialHeroSubtitle);
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      await Promise.all([
        send("/cms/content/hero_title", {
          method: "PATCH",
          body: JSON.stringify({ value: heroTitle, contentType: "text" })
        }),
        send("/cms/content/hero_subtitle", {
          method: "PATCH",
          body: JSON.stringify({ value: heroSubtitle, contentType: "text" })
        })
      ]);
      setStatus("Homepage hero content updated.");
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "CMS update failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input className="control" onChange={(event) => setHeroTitle(event.target.value)} value={heroTitle} />
      <textarea className="textarea" onChange={(event) => setHeroSubtitle(event.target.value)} value={heroSubtitle} />
      <button className="button" disabled={submitting} type="submit">
        {submitting ? "Saving..." : "Save Homepage Content"}
      </button>
      {status ? <span className="muted">{status}</span> : null}
    </form>
  );
}

export function CreateModuleForm({ courseId }: { courseId: string }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [orderIndex, setOrderIndex] = useState("0");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const data = await send(`/courses/${courseId}/modules`, {
        method: "POST",
        body: JSON.stringify({
          title,
          orderIndex: Number(orderIndex)
        })
      });
      setStatus(`Module created: ${data.title}`);
      setTitle("");
      setOrderIndex(String(Number(orderIndex) + 1));
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Module creation failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input className="control" onChange={(event) => setTitle(event.target.value)} placeholder="Module title" value={title} />
      <input className="control" onChange={(event) => setOrderIndex(event.target.value)} placeholder="Order index" value={orderIndex} />
      <button className="button-secondary" disabled={submitting || !title} type="submit">
        {submitting ? "Adding..." : "Add Module"}
      </button>
      {status ? <span className="muted">{status}</span> : null}
    </form>
  );
}

export function CreateLessonForm({ moduleId }: { moduleId: string }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [orderIndex, setOrderIndex] = useState("0");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const data = await send(`/courses/modules/${moduleId}/lessons`, {
        method: "POST",
        body: JSON.stringify({
          title,
          orderIndex: Number(orderIndex),
          isPreview: false
        })
      });
      setStatus(`Lesson created: ${data.title}`);
      setTitle("");
      setOrderIndex(String(Number(orderIndex) + 1));
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Lesson creation failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input className="control" onChange={(event) => setTitle(event.target.value)} placeholder="Lesson title" value={title} />
      <input className="control" onChange={(event) => setOrderIndex(event.target.value)} placeholder="Order index" value={orderIndex} />
      <button className="button-ghost" disabled={submitting || !title} type="submit">
        {submitting ? "Adding..." : "Add Lesson"}
      </button>
      {status ? <span className="muted">{status}</span> : null}
    </form>
  );
}
