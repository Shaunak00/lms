import { redirect } from "next/navigation";
import { getCookieSessionUser } from "./session-user";

type SessionUser = {
  id: string;
  name: string;
  role: string;
  status: string;
};

export async function getSessionUser() {
  return getCookieSessionUser();
}

function getDashboardHref(role: string) {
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

export async function redirectIfAuthenticated() {
  const user = await getSessionUser();

  if (user) {
    redirect(getDashboardHref(user.role));
  }

  return user;
}

export async function requireSession(...roles: string[]) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/auth/login");
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    redirect(getDashboardHref(user.role));
  }

  return user;
}
