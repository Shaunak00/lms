export function SessionBanner({ label }: { label: string }) {
  return (
    <div className="card">
      <div className="meta">
        <div>
          <strong>Session Context</strong>
          <div className="muted">{label}</div>
        </div>
        <span className="tag">live API</span>
      </div>
    </div>
  );
}
