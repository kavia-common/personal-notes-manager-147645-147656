import React from "react";
import { useUserStore } from "../store/user";
import clsx from "clsx";
import styles from "../layout.module.css";

// PUBLIC_INTERFACE
/**
 * Application header/navbar component.
 */
export default function Header() {
  const user = useUserStore((s) => s.user);
  const logout = useUserStore((s) => s.logout);
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <span className={clsx(styles.logo, "noselect")}>📝 Notes Manager</span>
        <nav>
          {user ? (
            <button className={styles.logoutBtn} onClick={logout}>
              Logout
            </button>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
