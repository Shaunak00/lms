import { ResetPasswordForm } from "../../../components/AuthForms";
import { redirectIfAuthenticated } from "../../../lib/session";

export default async function ResetPasswordPage() {
  await redirectIfAuthenticated();

  return (
    <main className="auth-shell">
      <div className="auth-card form-stack">
        <div>
          <div className="eyebrow">Account recovery</div>
          <h1 className="auth-heading">Choose a New Password</h1>
          <p className="muted">
            Complete the reset with the token issued by the backend and return to a normal session.
          </p>
        </div>
        <ResetPasswordForm />
      </div>
    </main>
  );
}
