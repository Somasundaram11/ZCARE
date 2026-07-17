import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/tokens";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "🏠" },
  { id: "checkin", label: "Check-In", icon: "✨" },
  { id: "coach", label: "AI Coach", icon: "🤖" },
  { id: "journal", label: "Journal", icon: "📝" },
  { id: "analytics", label: "Analytics", icon: "📊" },
  { id: "profile", label: "Profile", icon: "👤" },
];

export default function AppShell({ currentPage, onNavigate, children }) {
  const { user, logout } = useAuth();
  const [hoveredNav, setHoveredNav] = useState(null);

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Inter, sans-serif", background: C.cream }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          background: C.white,
          borderRight: `1px solid ${C.parchment}`,
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 100,
          boxShadow: "2px 0 16px rgba(0,0,0,0.03)",
        }}
      >
        {/* Logo */}
        <div style={{ padding: "24px 20px", borderBottom: `1px solid ${C.parchment}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                background: `linear-gradient(135deg, ${C.sage}, ${C.teal})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 2px 8px ${C.sage}40`,
              }}
            >
              <span style={{ fontSize: "20px" }}>🌿</span>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "18px", color: C.ink, letterSpacing: "-0.5px" }}>ZCARE</div>
              <div style={{ fontSize: "11px", color: C.muted, fontWeight: 500 }}>Wellness Companion</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: "4px" }}>
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            const isHovered = hoveredNav === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => onNavigate(item.id)}
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav(null)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 16px",
                  border: "none",
                  borderRadius: "12px",
                  background: isActive ? C.sageL : isHovered ? C.cream : "transparent",
                  color: isActive ? C.sage : C.charcoal,
                  fontSize: "14px",
                  fontWeight: isActive ? 600 : 500,
                  fontFamily: "Inter, sans-serif",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: "18px" }}>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User section */}
        <div style={{ padding: "16px 14px", borderTop: `1px solid ${C.parchment}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: `linear-gradient(135deg, ${C.lav}, ${C.clay})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: C.white,
                fontWeight: 700,
                fontSize: "14px",
              }}
            >
              {user?.name?.[0] || "U"}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "13px", fontWeight: 600, color: C.ink, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user?.name || "User"}
              </div>
              <div style={{ fontSize: "11px", color: C.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user?.email || ""}
              </div>
            </div>
          </div>
          <button
            id="btn-logout"
            onClick={logout}
            style={{
              width: "100%",
              padding: "8px",
              border: `1px solid ${C.parchment}`,
              borderRadius: "8px",
              background: "transparent",
              color: C.muted,
              fontSize: "12px",
              fontWeight: 500,
              fontFamily: "Inter, sans-serif",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = C.dangerL;
              e.target.style.color = C.danger;
              e.target.style.borderColor = C.danger;
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = C.muted;
              e.target.style.borderColor = C.parchment;
            }}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main
        style={{
          flex: 1,
          marginLeft: "240px",
          padding: "32px",
          minHeight: "100vh",
          overflowY: "auto",
        }}
      >
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>{children}</div>
      </main>
    </div>
  );
}
