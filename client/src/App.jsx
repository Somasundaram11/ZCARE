import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AppShell from "./layouts/AppShell";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import Dashboard from "./pages/Dashboard";
import CheckIn from "./pages/CheckIn";
import CoachPage from "./pages/CoachPage";
import JournalPage from "./pages/JournalPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ProfilePage from "./pages/ProfilePage";
import ResultPage from "./pages/ResultPage";

import "./index.css";

const PRIVATE_PAGES = {
  dashboard: Dashboard,
  checkin: CheckIn,
  coach: CoachPage,
  journal: JournalPage,
  analytics: AnalyticsPage,
  profile: ProfilePage,
  result: ResultPage,
};

function AppRouter() {
  const { user, loading, logout } = useAuth();
  const [publicPage, setPublicPage] = useState("landing");
  const [privatePage, setPrivatePage] = useState("dashboard");

  useEffect(() => {
    const handle = () => {
      logout();
      setPublicPage("login");
    };
    window.addEventListener("zcare:session-expired", handle);
    return () => window.removeEventListener("zcare:session-expired", handle);
  }, [logout]);

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#FAF8F4",
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "40px", marginBottom: "16px" }}>Z</div>
          <div style={{ color: "#888780", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
            Loading ZCARE...
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    switch (publicPage) {
      case "login":
        return <LoginPage onNavigate={setPublicPage} />;
      case "signup":
        return <SignupPage onNavigate={setPublicPage} />;
      case "forgot":
        return <ForgotPasswordPage onNavigate={setPublicPage} />;
      default:
        return <LandingPage onNavigate={setPublicPage} />;
    }
  }

  const PageComponent = PRIVATE_PAGES[privatePage] ?? Dashboard;
  return (
    <AppShell currentPage={privatePage} onNavigate={setPrivatePage}>
      <PageComponent onNavigate={setPrivatePage} />
    </AppShell>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
