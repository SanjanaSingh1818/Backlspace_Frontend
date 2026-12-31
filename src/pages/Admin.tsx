import { apiBaseUrl } from "../lib/apiBase";
import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AdminLogin from "../components/admin/AdminLogin";
import AdminDashboard from "../components/admin/AdminDashboard";

type AuthState = "checking" | "authenticated" | "anonymous";

export default function Admin() {
  // /admin and /admin/dashboard both render this component, so React keeps it
  // mounted across that navigation. Seeding the state from the stored token
  // means a fresh login no longer lands back on the login screen.
  const [authState, setAuthState] = useState<AuthState>(() =>
    localStorage.getItem("adminToken") ? "checking" : "anonymous"
  );
  const { pathname } = useLocation();

  const verifySession = useCallback(async (signal: AbortSignal) => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      setAuthState("anonymous");
      return;
    }

    try {
      const res = await fetch(`${apiBaseUrl}/api/admin/me`, {
        headers: { Authorization: `Bearer ${token}` },
        signal,
      });

      if (!res.ok) {
        // The token is stale - clear it so the next attempt starts clean.
        localStorage.removeItem("adminToken");
        setAuthState("anonymous");
        return;
      }

      const data = await res.json();
      if (data?.isAuthenticated) {
        setAuthState("authenticated");
      } else {
        localStorage.removeItem("adminToken");
        setAuthState("anonymous");
      }
    } catch (error) {
      if ((error as Error)?.name === "AbortError") return;
      // Network hiccup: keep the admin signed in locally rather than bouncing
      // them to the login form with a valid token in hand.
      setAuthState(localStorage.getItem("adminToken") ? "authenticated" : "anonymous");
    }
  }, []);

  // Re-check whenever the admin route changes, which is what happens right
  // after a successful login navigates to /admin/dashboard.
  useEffect(() => {
    const controller = new AbortController();
    void verifySession(controller.signal);
    return () => controller.abort();
  }, [pathname, verifySession]);

  const handleLoginSuccess = useCallback(() => setAuthState("authenticated"), []);

  const handleLogout = useCallback(() => {
    const token = localStorage.getItem("adminToken");
    localStorage.removeItem("adminToken");
    setAuthState("anonymous");

    // Revoke the server session in the background; local logout stays immediate.
    if (token) {
      void fetch(`${apiBaseUrl}/api/admin/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch((error) => console.warn("Admin server logout failed:", error));
    }
  }, []);

  if (authState === "checking") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return authState === "authenticated" ? (
    <AdminDashboard onLogout={handleLogout} />
  ) : (
    <AdminLogin onLoginSuccess={handleLoginSuccess} />
  );
}
