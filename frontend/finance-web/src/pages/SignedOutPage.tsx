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
        <p className="muted">You can close this tab, or jump back into the demo.</p>
        <button type="button" className="btn btn-primary" onClick={() => void auth.signinRedirect()}>
          Enter demo again
        </button>
      </div>
    </div>
  );
}

export default SignedOutPage;
