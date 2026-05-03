export default function DashboardLoading() {
  return (
    <main className="shell">
      <div className="dashboard-layout">
        <aside className="loading-shell">
          <div className="loading-bar loading-bar-short" />
          <div className="loading-bar loading-bar-wide" />
          <div className="loading-bar" />
          <div className="loading-bar" />
        </aside>
        <section className="form-stack">
          <div className="loading-grid">
            <div className="loading-card" />
            <div className="loading-card" />
            <div className="loading-card" />
            <div className="loading-card" />
          </div>
          <div className="loading-card" />
          <div className="loading-card" />
        </section>
      </div>
    </main>
  );
}
