"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { getApiBaseUrl } from "../lib/api-base";

async function request(path: string, init?: RequestInit) {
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

export function MarkLessonCompleteButton({
  enrollmentId,
  lessonId
}: {
  enrollmentId: string;
  lessonId: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleClick() {
    setSubmitting(true);
    setStatus(null);
    try {
      const data = await request(`/enrollments/${enrollmentId}/lessons/${lessonId}/complete`, {
        method: "POST"
      });
      setStatus(`Progress updated to ${data.progressPercent}%`);
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Update failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-stack">
      <button className="button-secondary" disabled={submitting} onClick={handleClick} type="button">
        {submitting ? "Updating..." : "Mark lesson complete"}
      </button>
      {status ? <span className="muted">{status}</span> : null}
    </div>
  );
}

export function BroadcastForm() {
  const router = useRouter();
  const [subject, setSubject] = useState("Platform update");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const data = await request("/notifications/broadcast", {
        method: "POST",
        body: JSON.stringify({ subject, body })
      });
      setStatus(`Announcement sent to ${data.sent} users.`);
      setBody("");
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Broadcast failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input className="control" onChange={(event) => setSubject(event.target.value)} value={subject} />
      <textarea className="textarea" onChange={(event) => setBody(event.target.value)} placeholder="Announcement body" value={body} />
      <button className="button" disabled={submitting} type="submit">
        {submitting ? "Sending..." : "Send announcement"}
      </button>
      {status ? <span className="muted">{status}</span> : null}
    </form>
  );
}

export function TrainerCourseActions({
  courseId,
  status
}: {
  courseId: string;
  status: string;
}) {
  const router = useRouter();
  const [currentStatus, setCurrentStatus] = useState(status);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<string | null>(null);

  async function run(action: "submit" | "archive") {
    setSubmitting(action);
    setMessage(null);
    try {
      if (action === "submit") {
        await request(`/courses/${courseId}/submit`, { method: "POST" });
        setCurrentStatus("in_review");
        setMessage("Course submitted for review.");
      } else {
        await request(`/courses/${courseId}`, { method: "DELETE" });
        setCurrentStatus("archived");
        setMessage("Course archived.");
      }
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Action failed");
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <div className="form-stack">
      <div className="inline-actions">
        {currentStatus === "draft" ? (
          <button
            className="button-secondary"
            disabled={Boolean(submitting)}
            onClick={() => run("submit")}
            type="button"
          >
            {submitting === "submit" ? "Submitting..." : "Submit for Review"}
          </button>
        ) : null}
        {currentStatus !== "archived" ? (
          <button
            className="button-ghost"
            disabled={Boolean(submitting)}
            onClick={() => run("archive")}
            type="button"
          >
            {submitting === "archive" ? "Archiving..." : "Archive"}
          </button>
        ) : null}
      </div>
      {message ? <span className="muted">{message}</span> : null}
    </div>
  );
}

export function AdminCourseModerationActions({
  courseId,
  status,
  isFeatured
}: {
  courseId: string;
  status: string;
  isFeatured: boolean;
}) {
  const router = useRouter();
  const [currentStatus, setCurrentStatus] = useState(status);
  const [featured, setFeatured] = useState(isFeatured);
  const [feedback, setFeedback] = useState("Needs stronger lesson structure.");
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<string | null>(null);

  async function run(action: "approve" | "reject" | "feature" | "archive") {
    setSubmitting(action);
    setMessage(null);
    try {
      if (action === "approve") {
        await request(`/courses/${courseId}/approve`, { method: "POST" });
        setCurrentStatus("published");
        setMessage("Course approved.");
      } else if (action === "reject") {
        await request(`/courses/${courseId}/reject`, {
          method: "POST",
          body: JSON.stringify({ feedback })
        });
        setCurrentStatus("draft");
        setMessage("Course returned to draft.");
      } else if (action === "feature") {
        await request(`/courses/${courseId}/feature`, {
          method: "PATCH",
          body: JSON.stringify({ isFeatured: !featured })
        });
        setFeatured((value) => !value);
        setMessage(featured ? "Course unfeatured." : "Course featured.");
      } else {
        await request(`/courses/${courseId}`, { method: "DELETE" });
        setCurrentStatus("archived");
        setMessage("Course archived.");
      }
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Action failed");
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <div className="form-stack">
      <div className="inline-actions">
        {currentStatus === "in_review" ? (
          <>
            <button
              className="button-secondary"
              disabled={Boolean(submitting)}
              onClick={() => run("approve")}
              type="button"
            >
              {submitting === "approve" ? "Approving..." : "Approve"}
            </button>
            <button
              className="button-ghost"
              disabled={Boolean(submitting)}
              onClick={() => run("reject")}
              type="button"
            >
              {submitting === "reject" ? "Rejecting..." : "Reject"}
            </button>
          </>
        ) : null}
        <button
          className="button-ghost"
          disabled={Boolean(submitting)}
          onClick={() => run("feature")}
          type="button"
        >
          {submitting === "feature" ? "Updating..." : featured ? "Unfeature" : "Feature"}
        </button>
        {currentStatus !== "archived" ? (
          <button
            className="button-ghost"
            disabled={Boolean(submitting)}
            onClick={() => run("archive")}
            type="button"
          >
            {submitting === "archive" ? "Archiving..." : "Archive"}
          </button>
        ) : null}
      </div>
      {currentStatus === "in_review" ? (
        <input
          className="control"
          onChange={(event) => setFeedback(event.target.value)}
          placeholder="Rejection feedback"
          value={feedback}
        />
      ) : null}
      {message ? <span className="muted">{message}</span> : null}
    </div>
  );
}

export function UserStatusActions({
  userId,
  userName,
  role,
  status
}: {
  userId: string;
  userName: string;
  role: string;
  status: string;
}) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function toggleStatus() {
    setSubmitting(true);
    setMessage(null);
    try {
      const nextStatus = status === "active" ? "inactive" : "active";
      await request(`/users/${userId}`, {
        method: "PATCH",
        body: JSON.stringify({ name: userName, role, status: nextStatus })
      });
      setMessage(`User marked ${nextStatus}.`);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Update failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-stack">
      <button className="button-ghost" disabled={submitting} onClick={toggleStatus} type="button">
        {submitting ? "Updating..." : status === "active" ? "Deactivate" : "Activate"}
      </button>
      {message ? <span className="muted">{message}</span> : null}
    </div>
  );
}
