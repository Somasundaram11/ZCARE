import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/tokens";
import Card from "../components/Card";
import Btn from "../components/Btn";
import api from "../utils/api";
import { scoreLabel, scoreColor } from "../utils/wellness";

export default function Dashboard({ onNavigate }) {
  const { user } = useAuth();
  const [logs, setLogs] = useState([]);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/logs/history").catch(() => ({ data: [] })),
      api.get("/logs/streak").catch(() => ({ data: { streak: 0 } })),
    ]).then(([logsRes, streakRes]) => {
      setLogs(Array.isArray(logsRes.data) ? logsRes.data : (logsRes.data.logs || []));
      setStreak(streakRes.data.streak || 0);
      setLoading(false);
    });
  }, []);

  const latestLog = logs[logs.length - 1];
  const latestScore = latestLog?.wellnessScore || 0;
  const greeting = new Date().getHours() < 12 ? "Good Morning" : new Date().getHours() < 17 ? "Good Afternoon" : "Good Evening";

  const quickStats = [
    { label: "Streak", value: `${streak} day${streak !== 1 ? "s" : ""}`, icon: "🔥", bg: C.amberL, color: C.amber },
    { label: "Total Logs", value: logs.length, icon: "📊", bg: C.lavL, color: C.lav },
    { label: "Wellness", value: latestScore ? `${latestScore}/100` : "—", icon: "💚", bg: C.tealL, color: C.teal },
    { label: "Avg Sleep", value: logs.length ? `${(logs.reduce((s, l) => s + l.sleep, 0) / logs.length).toFixed(1)}h` : "—", icon: "🌙", bg: C.sageL, color: C.sage },
  ];

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "40px", marginBottom: "12px", animation: "pulse 1.5s infinite" }}>🌿</div>
          <p style={{ color: C.muted, fontWeight: 500 }}>Loading your wellness data...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, margin: "0 0 4px" }}>
          {greeting}, {user?.name?.split(" ")[0] || "there"} 👋
        </h1>
        <p style={{ color: C.muted, fontSize: "15px", margin: 0 }}>Here's your wellness overview</p>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {quickStats.map((stat, i) => (
          <Card key={i} hover>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "12px",
                  background: stat.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                }}
              >
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: "11px", color: C.muted, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>{stat.label}</div>
                <div style={{ fontSize: "22px", fontWeight: 700, color: stat.color }}>{stat.value}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Wellness Score Card */}
      {latestLog && (
        <Card style={{ marginBottom: "24px", background: `linear-gradient(135deg, ${C.white}, ${C.sageL}40)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: C.ink, margin: "0 0 8px" }}>Latest Wellness Score</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                <span style={{ fontSize: "48px", fontWeight: 800, color: scoreColor(latestScore) }}>{latestScore}</span>
                <span style={{ fontSize: "18px", color: C.muted }}>/100</span>
              </div>
              <div style={{ fontSize: "14px", fontWeight: 500, color: scoreColor(latestScore), marginTop: "4px" }}>{scoreLabel(latestScore)}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              {latestLog.aiReport && (
                <div>
                  <div style={{ fontSize: "12px", color: C.muted, marginBottom: "4px" }}>Day Type</div>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: "8px",
                      background: C.lavL,
                      color: C.lav,
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    {latestLog.aiReport.dayClassification || "—"}
                  </div>
                  <div style={{ fontSize: "12px", color: C.muted, marginTop: "8px" }}>Burnout Risk</div>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: "8px",
                      background: latestLog.aiReport.burnoutRisk === "Low" ? C.tealL : latestLog.aiReport.burnoutRisk === "High" ? C.dangerL : C.amberL,
                      color: latestLog.aiReport.burnoutRisk === "Low" ? C.teal : latestLog.aiReport.burnoutRisk === "High" ? C.danger : C.amber,
                      fontSize: "13px",
                      fontWeight: 600,
                      marginTop: "4px",
                    }}
                  >
                    {latestLog.aiReport.burnoutRisk || "—"}
                  </div>
                </div>
              )}
            </div>
          </div>
          {latestLog.aiReport?.summary && (
            <p style={{ fontSize: "14px", color: C.muted, marginTop: "16px", lineHeight: 1.6, borderTop: `1px solid ${C.parchment}`, paddingTop: "16px" }}>
              {latestLog.aiReport.summary}
            </p>
          )}
        </Card>
      )}

      {/* Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
        <Card hover onClick={() => onNavigate("checkin")} style={{ cursor: "pointer", textAlign: "center", padding: "28px 20px" }}>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>✨</div>
          <div style={{ fontSize: "15px", fontWeight: 600, color: C.ink, marginBottom: "4px" }}>Daily Check-In</div>
          <div style={{ fontSize: "12px", color: C.muted }}>Log your wellness today</div>
        </Card>
        <Card hover onClick={() => onNavigate("coach")} style={{ cursor: "pointer", textAlign: "center", padding: "28px 20px" }}>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>🤖</div>
          <div style={{ fontSize: "15px", fontWeight: 600, color: C.ink, marginBottom: "4px" }}>AI Coach</div>
          <div style={{ fontSize: "12px", color: C.muted }}>Get wellness advice</div>
        </Card>
        <Card hover onClick={() => onNavigate("journal")} style={{ cursor: "pointer", textAlign: "center", padding: "28px 20px" }}>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>📝</div>
          <div style={{ fontSize: "15px", fontWeight: 600, color: C.ink, marginBottom: "4px" }}>Journal</div>
          <div style={{ fontSize: "12px", color: C.muted }}>Write your thoughts</div>
        </Card>
      </div>

      {/* Recent Logs */}
      {logs.length > 0 && (
        <Card>
          <h3 style={{ fontSize: "16px", fontWeight: 600, color: C.ink, margin: "0 0 16px" }}>Recent Check-Ins</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {logs.slice(-5).reverse().map((log, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  borderRadius: "10px",
                  background: C.cream,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ fontSize: "13px", color: C.muted, fontWeight: 500, minWidth: "80px" }}>
                    {new Date(log.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                  </div>
                  <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: C.charcoal }}>
                    <span>😊 {log.mood}/10</span>
                    <span>⚡ {log.energy}/10</span>
                    <span>😴 {log.sleep}h</span>
                  </div>
                </div>
                <div
                  style={{
                    padding: "4px 12px",
                    borderRadius: "8px",
                    background: `${scoreColor(log.wellnessScore)}15`,
                    color: scoreColor(log.wellnessScore),
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  {log.wellnessScore}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {logs.length === 0 && (
        <Card style={{ textAlign: "center", padding: "48px 24px" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🌱</div>
          <h3 style={{ fontSize: "18px", fontWeight: 600, color: C.ink, marginBottom: "8px" }}>Start Your Wellness Journey</h3>
          <p style={{ color: C.muted, fontSize: "14px", marginBottom: "24px" }}>Log your first check-in to see your wellness insights</p>
          <Btn onClick={() => onNavigate("checkin")}>Start First Check-In</Btn>
        </Card>
      )}
    </div>
  );
}
