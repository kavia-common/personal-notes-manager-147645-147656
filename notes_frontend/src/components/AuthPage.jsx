import React, { useState } from "react";
import { useUserStore } from "../store/user";
import styles from "../auth.module.css";

// PUBLIC_INTERFACE
/**
 * Simple login form with email/password (ready for backend connection).
 */
export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const login = useUserStore((s) => s.login);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    // TODO: Replace below with backend API call
    if (!email || !password) {
      return setError("Email and password required.");
    }
    // Dummy auth: login any non-empty credentials
    login({ email }, "demo-token");
  }

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h2>{mode === "login" ? "Login" : "Sign Up"}</h2>
        {error && <div className={styles.error}>{error}</div>}
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={styles.input}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={styles.input}
          />
        </label>
        <button type="submit" className={styles.submitBtn}>
          {mode === "login" ? "Login" : "Sign Up"}
        </button>
        <div className={styles.toggleMode}>
          {mode === "login" ? (
            <>
              Don't have an account?{" "}
              <span
                className={styles.link}
                onClick={() => setMode("signup")}
              >
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className={styles.link}
                onClick={() => setMode("login")}
              >
                Log in
              </span>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
