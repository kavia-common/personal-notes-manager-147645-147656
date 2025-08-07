import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";
import styles from "../layout.module.css";

// PUBLIC_INTERFACE
/**
 * Main layout structure: header, sidebar, main area, and footer.
 */
export default function Layout({ children }) {
  return (
    <div className={styles.layoutRoot}>
      <Header />
      <div className={styles.contentContainer}>
        <Sidebar />
        <main className={styles.mainArea}>{children}</main>
      </div>
      <Footer />
    </div>
  );
}
