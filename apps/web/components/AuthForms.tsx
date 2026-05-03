"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { getApiBaseUrl } from "../lib/api-base";

async function postJson(path: string, body: Record<string, unknown>) {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    credentials: "include",
    body: JSON.stringify(body)
  });

  const payload = await response.json();
  if (!response.ok || payload.success === false) {
    throw new Error(payload?.error?.message ?? "Request failed");
  }
  return payload.data;
}

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("student@ascentai.dev");
  const [password, setPassword] = useState("Password123!");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const data = await postJson("/auth/login", { email, password });
      const role = data.user.role as string;
      setStatus(`Signed in as ${data.user.name}. Redirecting to ${role} dashboard.`);
      router.push(`/dashboard/${role}`);
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Login failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input
        autoComplete="email"
        className="control"
        name="email"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        type="email"
        value={email}
      />
      <input
        autoComplete="current-password"
        className="control"
        name="password"
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
        type="password"
        value={password}
      />
      <button className="button" disabled={submitting} type="submit">
        {submitting ? "Signing In..." : "Sign In"}
      </button>
      <div className="auth-note">Demo account: student@ascentai.dev / Password123!</div>
      <div className="auth-links">
        <Link href="/auth/forgot-password">Forgot password?</Link>
        <Link href="/auth/register">Create account</Link>
      </div>
      {status ? <div className="status-message">{status}</div> : null}
    </form>
  );
}

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const passwordMismatch = useMemo(
    () => confirmPassword.length > 0 && password !== confirmPassword,
    [confirmPassword, password]
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (passwordMismatch) {
      setStatus("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const data = await postJson("/auth/register", { name, email, password, role });
      setStatus(
        `Registration created. Verification token for local development: ${data.verificationToken}`
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input autoComplete="name" className="control" name="name" onChange={(event) => setName(event.target.value)} placeholder="Full name" value={name} />
      <input autoComplete="email" className="control" name="email" onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" value={email} />
      <select className="select" name="role" onChange={(event) => setRole(event.target.value)} value={role}>
        <option value="student">Student</option>
        <option value="trainer">Trainer</option>
      </select>
      <input autoComplete="new-password" className="control" name="password" onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" value={password} />
      <input
        autoComplete="new-password"
        className="control"
        name="confirmPassword"
        onChange={(event) => setConfirmPassword(event.target.value)}
        placeholder="Confirm Password"
        type="password"
        value={confirmPassword}
      />
      <button className="button" disabled={submitting || passwordMismatch} type="submit">
        {submitting ? "Registering..." : "Register"}
      </button>
      <div className="auth-links">
        <Link href="/auth/login">Already have an account?</Link>
      </div>
      {status ? <div className={`status-message${passwordMismatch ? " error" : ""}`}>{status}</div> : null}
    </form>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const data = await postJson("/auth/forgot-password", { email });
      setStatus(data.message as string);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Request failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input
        autoComplete="email"
        className="control"
        name="email"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        type="email"
        value={email}
      />
      <button className="button" disabled={submitting} type="submit">
        {submitting ? "Sending..." : "Send reset link"}
      </button>
      <div className="auth-links">
        <Link href="/auth/login">Back to sign in</Link>
      </div>
      {status ? <div className="status-message">{status}</div> : null}
    </form>
  );
}

export function ResetPasswordForm() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmPassword) {
      setStatus("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    setStatus(null);
    try {
      await postJson("/auth/reset-password", { token, password });
      setStatus("Password updated successfully.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Reset failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <input className="control" name="token" onChange={(event) => setToken(event.target.value)} placeholder="Reset token" value={token} />
      <input
        autoComplete="new-password"
        className="control"
        name="password"
        onChange={(event) => setPassword(event.target.value)}
        placeholder="New password"
        type="password"
        value={password}
      />
      <input
        autoComplete="new-password"
        className="control"
        name="confirmPassword"
        onChange={(event) => setConfirmPassword(event.target.value)}
        placeholder="Confirm new password"
        type="password"
        value={confirmPassword}
      />
      <button className="button" disabled={submitting} type="submit">
        {submitting ? "Updating..." : "Update password"}
      </button>
      <div className="auth-links">
        <Link href="/auth/login">Back to sign in</Link>
      </div>
      {status ? <div className={`status-message${password !== confirmPassword && confirmPassword ? " error" : ""}`}>{status}</div> : null}
    </form>
  );
}
