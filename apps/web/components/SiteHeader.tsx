import Link from "next/link";
import { getCookieSessionUser } from "../lib/session-user";
import { HeaderAuthControls } from "./HeaderAuthControls";
import { ThemeToggle } from "./ThemeToggle";

function getWorkspaceHref(role: string) {
  switch (role) {
    case "trainer":
      return "/dashboard/trainer";
    case "coordinator":
      return "/dashboard/coordinator";
    case "admin":
      return "/dashboard/admin";
    case "student":
    default:
      return "/dashboard/student";
  }
}

export async function SiteHeader() {
  const user = await getCookieSessionUser();
  const workspaceHref = user ? getWorkspaceHref(user.role) : null;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark">AI</span>
          <span>Ascent AI Academy</span>
        </Link>
        <nav className="main-nav">
          <Link href="/">Home</Link>
          <Link href="/courses">Courses</Link>
          {workspaceHref ? <Link href={workspaceHref}>Workspace</Link> : <Link href="/auth/login">Login</Link>}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <HeaderAuthControls user={user} />
        </div>
      </div>
    </header>
  );
}
