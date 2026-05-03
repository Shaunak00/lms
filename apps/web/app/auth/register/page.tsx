import { RegisterForm } from "../../../components/AuthForms";
import { redirectIfAuthenticated } from "../../../lib/session";

export default async function RegisterPage() {
  await redirectIfAuthenticated();

  return (
    <main className="auth-shell">
      <div className="auth-card form-stack">
        <div>
          <div className="eyebrow">Join the platform</div>
          <h1 className="auth-heading">Create Your Account</h1>
          <p className="muted">
            Student and trainer onboarding is self-serve in this release, with the rest of the
            workflow opening after verification.
          </p>
        </div>
        <RegisterForm />
      </div>
    </main>
  );
}
