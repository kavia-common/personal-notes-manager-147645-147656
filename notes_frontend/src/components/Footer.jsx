import React from "react";
import styles from "../layout.module.css";

// PUBLIC_INTERFACE
/**
 * Application footer component.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>
        &copy; {new Date().getFullYear()} Notes Manager
      </span>
    </footer>
  );
}
