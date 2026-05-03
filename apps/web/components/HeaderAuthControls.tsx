"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getApiBaseUrl } from "../lib/api-base";

type SessionUser = {
  id: string;
  name: string;
  role: string;
  status: string;
};

export function HeaderAuthControls({ user }: { user: SessionUser | null }) {
  const router = useRouter();

  async function logout() {
    try {
      await fetch(`${getApiBaseUrl()}/auth/logout`, {
        method: "POST",
        credentials: "include"
      });
    } finally {
      router.push("/");
      router.refresh();
    }
  }

  if (!user) {
    return (
      <div className="nav-actions">
        <Link className="button-ghost" href="/auth/login">
          Login
        </Link>
        <Link className="button" href="/auth/register">
          Get Started
        </Link>
      </div>
    );
  }

  return (
    <div className="nav-actions">
      <Link className="button-ghost" href={`/dashboard/${user.role}`}>
        {user.name}
      </Link>
      <button className="button-secondary" onClick={logout} type="button">
        Logout
      </button>
    </div>
  );
}
