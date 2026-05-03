import { ForgotPasswordForm } from "../../../components/AuthForms";
import { redirectIfAuthenticated } from "../../../lib/session";

export default async function ForgotPasswordPage() {
  await redirectIfAuthenticated();

  return (
    <main className="auth-shell">
      <div className="auth-card form-stack">
        <div>
          <div className="eyebrow">Account recovery</div>
          <h1 className="auth-heading">Reset Access</h1>
          <p className="muted">
            Request a reset link without exposing whether the email already exists in the system.
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
