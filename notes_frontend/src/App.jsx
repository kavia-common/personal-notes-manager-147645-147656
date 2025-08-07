import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useUserStore } from "./store/user";
import AuthPage from "./components/AuthPage";
import NotesPage from "./components/NotesPage";
import Layout from "./components/Layout";

/**
 * Set primary color variables based on project colors/theme on application init.
 */
function useAppTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", "#4F8EF7");
    root.style.setProperty("--color-secondary", "#1A202C");
    root.style.setProperty("--color-accent", "#FFD700");
    root.style.setProperty("--header-height", "56px");
    root.style.setProperty("--sidebar-width", "220px");
  }, []);
}

// PUBLIC_INTERFACE
/**
 * Main application component routing to authentication or notes manager views.
 */
export default function App() {
  useAppTheme();
  const isAuthenticated = useUserStore((s) => !!s.user);
  const location = useLocation();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/" replace /> : <AuthPage />
        }
      />
      <Route
        path="/*"
        element={
          isAuthenticated ? (
            <Layout>
              <NotesPage />
            </Layout>
          ) : (
            <Navigate to="/login" replace state={{ from: location }} />
          )
        }
      />
    </Routes>
  );
}
