"use client";

export default function RootError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="shell">
      <section className="section">
        <div className="empty-state empty-state-spaced">
          <h2>Something went wrong</h2>
          <p>{error.message || "The page failed to load. Try again."}</p>
          <button className="button" onClick={reset} type="button">
            Retry
          </button>
        </div>
      </section>
    </main>
  );
}
