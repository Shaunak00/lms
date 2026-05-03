import Link from "next/link";

type Item = {
  href: string;
  label: string;
};

export function DashboardSidebar({
  title,
  subtitle,
  items,
  activeHref
}: {
  title: string;
  subtitle: string;
  items: Item[];
  activeHref: string;
}) {
  return (
    <aside className="dashboard-sidebar hero-copy sidebar-shell">
      <div className="form-stack">
        <div>
          <div className="eyebrow">Workspace</div>
          <h2 className="sidebar-title">{title}</h2>
          <p className="muted sidebar-copy">
            {subtitle}
          </p>
        </div>
        <div className="sidebar-links">
          {items.map((item) => (
            <Link
              className={`sidebar-link${item.href === activeHref ? " active" : ""}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
