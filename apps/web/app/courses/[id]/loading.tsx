export default function CourseDetailLoading() {
  return (
    <main className="shell">
      <div className="detail-layout">
        <section className="loading-shell">
          <div className="loading-bar loading-bar-short" />
          <div className="loading-bar loading-bar-wide" />
          <div className="loading-media" />
          <div className="loading-card" />
        </section>
        <aside className="loading-shell">
          <div className="loading-bar loading-bar-short" />
          <div className="loading-bar" />
          <div className="loading-bar" />
          <div className="loading-card" />
        </aside>
      </div>
    </main>
  );
}
