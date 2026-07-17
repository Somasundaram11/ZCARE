import { C } from "../utils/tokens";

export default function AuthWrapper({ children, title, subtitle }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${C.sageL} 0%, ${C.cream} 50%, ${C.lavL} 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          background: C.white,
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 12px 48px rgba(0,0,0,0.08)",
          border: `1px solid ${C.parchment}`,
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: `linear-gradient(135deg, ${C.sage}, ${C.teal})`,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "16px",
              boxShadow: `0 4px 16px ${C.sage}40`,
            }}
          >
            <span style={{ fontSize: "28px" }}>🌿</span>
          </div>
          <h1 style={{ fontSize: "26px", fontWeight: 800, color: C.ink, margin: "0 0 6px" }}>{title || "ZCARE"}</h1>
          {subtitle && <p style={{ color: C.muted, fontSize: "14px", margin: 0 }}>{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
