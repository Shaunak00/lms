import { cookies } from "next/headers";

type SessionUser = {
  id: string;
  name: string;
  role: string;
  status: string;
};

type AccessTokenPayload = {
  sub?: string;
  role?: string;
  name?: string;
  email?: string;
};

function decodePayload(token: string): AccessTokenPayload | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const decoded = Buffer.from(padded, "base64").toString("utf8");
    return JSON.parse(decoded) as AccessTokenPayload;
  } catch {
    return null;
  }
}

function formatNameFromEmail(email?: string) {
  if (!email) return "Account";
  const localPart = email.split("@")[0] ?? "account";
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function getCookieSessionUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get("accessToken")?.value;
  if (!token) return null;

  const payload = decodePayload(token);
  if (!payload?.sub || !payload?.role) return null;

  return {
    id: payload.sub,
    role: payload.role,
    name: payload.name ?? formatNameFromEmail(payload.email),
    status: "active"
  };
}
