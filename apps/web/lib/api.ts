const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

type ApiResponse<T> = {
  success: boolean;
  data: T;
  meta?: Record<string, unknown>;
};

type ApiFetchOptions = RequestInit & {
  authenticated?: boolean;
};

export async function apiFetch<T>(path: string, init?: ApiFetchOptions): Promise<T> {
  let authHeaders: Record<string, string> = {};

  if (typeof window === "undefined" && init?.authenticated) {
    const { cookies } = await import("next/headers");
    const accessToken = (await cookies()).get("accessToken")?.value;
    if (accessToken) {
      authHeaders = {
        Authorization: `Bearer ${accessToken}`
      };
    }
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: init?.authenticated ? "no-store" : (init?.cache ?? "force-cache"),
    next: init?.authenticated ? undefined : { revalidate: 60 },
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...(init?.headers ?? {})
    }
  });

  if (!response.ok) {
    throw new Error(`Request failed for ${path}`);
  }

  const payload = (await response.json()) as ApiResponse<T>;
  return payload.data;
}

export async function safeApiFetch<T>(path: string, fallback: T, init?: ApiFetchOptions): Promise<T> {
  try {
    return await apiFetch<T>(path, init);
  } catch {
    return fallback;
  }
}
