import { useAuth } from "react-oidc-context";
import styles from "./SignedOutPage.module.css";

function SignedOutPage() {
  const auth = useAuth();

  return (
    <div className={styles.screen}>
      <div className={styles.panel}>
        <p className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">
            E
          </span>
          Expense Tracker
        </p>
        <h1>You've signed out</h1>
        <p className="muted">
          For a smooth demo experience, this site signs you back in as testuser automatically, which is why logging
          out just brings you here instead of a login screen. To try the real sign-in flow, run the project locally
          with Docker Compose.
        </p>
        <button type="button" className="btn btn-primary" onClick={() => void auth.signinRedirect()}>
          Enter demo again
        </button>
      </div>
    </div>
  );
}

export default SignedOutPage;
