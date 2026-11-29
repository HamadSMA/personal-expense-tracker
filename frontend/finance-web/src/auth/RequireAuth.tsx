import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import { hasAuthParams, useAuth } from "react-oidc-context";
import StatusMessage from "../components/StatusMessage";
import styles from "./RequireAuth.module.css";

const LOADING_SCREEN_DELAY_MS = 200;

export function RequireAuth() {
  const auth = useAuth();
  const { isAuthenticated, isLoading, activeNavigator, error, signinRedirect } = auth;
  const [showLoadingScreen, setShowLoadingScreen] = useState(false);

  useEffect(() => {
    if (!hasAuthParams() && !isAuthenticated && !isLoading && !activeNavigator && !error) {
      const { pathname, search, hash } = window.location;
      void signinRedirect({ state: { returnTo: pathname + search + hash } });
    }
  }, [isAuthenticated, isLoading, activeNavigator, error, signinRedirect]);

  useEffect(() => {
    if (isAuthenticated || error) {
      return undefined;
    }
    const timer = setTimeout(() => setShowLoadingScreen(true), LOADING_SCREEN_DELAY_MS);
    return () => {
      clearTimeout(timer);
      setShowLoadingScreen(false);
    };
  }, [isAuthenticated, error]);

  if (error) {
    return (
      <div className={styles.screen}>
        <div className={styles.panel}>
          <p className={styles.brand}>
            <span className={styles.logo} aria-hidden="true">
              E
            </span>
            Expense Tracker
          </p>
          <StatusMessage variant="error">Sign-in failed: {error.message}</StatusMessage>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (!showLoadingScreen) {
      return null;
    }
    return (
      <div className={styles.screen}>
        <div className={styles.panel}>
          <p className={styles.brand}>
            <span className={styles.logo} aria-hidden="true">
              E
            </span>
            Expense Tracker
          </p>
          <StatusMessage variant="loading">Signing in…</StatusMessage>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
