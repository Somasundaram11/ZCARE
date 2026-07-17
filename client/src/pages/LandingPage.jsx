import { useState } from "react";
import { C } from "../utils/tokens";
import Btn from "../components/Btn";

export default function LandingPage({ onNavigate }) {
  const [hovered, setHovered] = useState(null);

  const features = [
    { icon: "✨", title: "Daily Check-Ins", desc: "Track mood, energy, sleep, and more with a guided flow", color: C.sage },
    { icon: "🤖", title: "AI Coach", desc: "Get personalized wellness advice powered by AI", color: C.lav },
    { icon: "📝", title: "Smart Journal", desc: "Write freely — AI analyzes your emotional patterns", color: C.clay },
    { icon: "📊", title: "Deep Analytics", desc: "Visualize trends and get burnout risk insights", color: C.teal },
  ];

  return (
    <div style={{ minHeight: "100vh", fontFamily: "Inter, sans-serif", background: C.cream }}>
      {/* Hero */}
      <header
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "40px 20px",
          background: `linear-gradient(180deg, ${C.sageL} 0%, ${C.cream} 40%, ${C.lavL} 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Floating orbs */}
        <div
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${C.sage}15, transparent 70%)`,
            top: "10%",
            left: "-5%",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${C.lav}12, transparent 70%)`,
            bottom: "10%",
            right: "-3%",
            animation: "float 10s ease-in-out infinite reverse",
          }}
        />

        {/* Logo */}
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "24px",
            background: `linear-gradient(135deg, ${C.sage}, ${C.teal})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px",
            boxShadow: `0 8px 32px ${C.sage}40`,
          }}
        >
          <span style={{ fontSize: "40px" }}>🌿</span>
        </div>

        <h1
          style={{
            fontSize: "clamp(42px, 6vw, 64px)",
            fontWeight: 800,
            color: C.ink,
            margin: "0 0 16px",
            letterSpacing: "-1.5px",
            lineHeight: 1.1,
          }}
        >
          ZCARE
        </h1>
        <p
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: C.muted,
            maxWidth: "500px",
            margin: "0 0 40px",
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          Your AI-powered wellness companion. Track your wellbeing, get personalized insights, and build healthier habits — every single day.
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
          <Btn size="lg" onClick={() => onNavigate("signup")} style={{ borderRadius: "16px", boxShadow: `0 4px 16px ${C.sage}40` }}>
            Get Started Free
          </Btn>
          <Btn variant="secondary" size="lg" onClick={() => onNavigate("login")} style={{ borderRadius: "16px" }}>
            Sign In
          </Btn>
        </div>
      </header>

      {/* Features */}
      <section style={{ padding: "80px 20px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: "32px", fontWeight: 700, color: C.ink, marginBottom: "48px", letterSpacing: "-0.5px" }}>
          Everything You Need for Better Wellness
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
          {features.map((f, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: C.white,
                borderRadius: "20px",
                padding: "32px 24px",
                border: `1px solid ${C.parchment}`,
                transition: "all 0.3s ease",
                transform: hovered === i ? "translateY(-4px)" : "translateY(0)",
                boxShadow: hovered === i ? "0 12px 32px rgba(0,0,0,0.08)" : "0 2px 8px rgba(0,0,0,0.03)",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  background: `${f.color}15`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                  fontSize: "24px",
                }}
              >
                {f.icon}
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: C.ink, margin: "0 0 8px" }}>{f.title}</h3>
              <p style={{ fontSize: "14px", color: C.muted, margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "60px 20px",
          textAlign: "center",
          background: `linear-gradient(135deg, ${C.sage}08, ${C.lav}08)`,
        }}
      >
        <h2 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, marginBottom: "16px" }}>Ready to Transform Your Wellness?</h2>
        <p style={{ color: C.muted, fontSize: "16px", marginBottom: "32px" }}>Start your journey today. It only takes 30 seconds.</p>
        <Btn size="lg" onClick={() => onNavigate("signup")} style={{ borderRadius: "16px" }}>
          Create Free Account
        </Btn>
      </section>
    </div>
  );
}
