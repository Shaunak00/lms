export function getApiBaseUrl() {
  if (typeof window !== "undefined") {
    return `${window.location.protocol}//${window.location.hostname}:4000`;
  }

  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
}
