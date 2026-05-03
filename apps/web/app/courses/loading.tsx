export default function CoursesLoading() {
  return (
    <main className="shell">
      <section className="split-page">
        <aside className="filter-panel">
          <div className="loading-shell">
            <div className="loading-bar loading-bar-short" />
            <div className="loading-bar loading-bar-wide" />
            <div className="loading-bar" />
            <div className="loading-bar" />
          </div>
        </aside>
        <section className="loading-grid">
          <div className="loading-card" />
          <div className="loading-card" />
          <div className="loading-card" />
          <div className="loading-card" />
        </section>
      </section>
    </main>
  );
}
