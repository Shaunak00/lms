import { LoginForm } from "../../../components/AuthForms";
import { redirectIfAuthenticated } from "../../../lib/session";

export default async function LoginPage() {
  await redirectIfAuthenticated();

  return (
    <main className="auth-shell">
      <div className="auth-card form-stack">
        <div>
          <div className="eyebrow">Authentication</div>
          <h1 className="auth-heading">Welcome Back</h1>
          <p className="muted">
            Sign in to continue into the learner, trainer, coordinator, or admin workspace.
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
