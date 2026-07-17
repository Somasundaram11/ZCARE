import { useState, useEffect } from "react";
import { C } from "../utils/tokens";
import Card from "../components/Card";
import api from "../utils/api";

export default function AnalyticsPage() {
  const fallbackData = {
  totalLogs: 12,
  burnoutRisk: "Low",
  averages: {
    wellnessScore: 84,
    mood: 8.2,
    energy: 7.8,
    stress: 4.1,
    sleep: 7.3,
    water: 2.5,
  },
  trends: {
    mood: "improving",
    energy: "stable",
    stress: "declining",
    sleep: "improving",
  },
  chartData: [
    { date: "2026-05-26", wellnessScore: 78 },
    { date: "2026-05-27", wellnessScore: 82 },
    { date: "2026-05-28", wellnessScore: 85 },
    { date: "2026-05-29", wellnessScore: 81 },
    { date: "2026-05-30", wellnessScore: 88 },
    { date: "2026-05-31", wellnessScore: 90 },
    { date: "2026-06-01", wellnessScore: 84 },
  ],
};

const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(7);

  useEffect(() => {
    setLoading(true);
    api.get(`/analytics/summary?days=${days}`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [days]);

  if (loading) return <div style={{ textAlign: "center", padding: "40px" }}>Loading analytics...</div>;
  if (!data) return <div style={{ textAlign: "center", padding: "40px" }}>Failed to load analytics</div>;

  const renderTrendIcon = (trend) => {
    if (trend === "improving") return <span style={{ color: C.teal }}>↗</span>;
    if (trend === "declining") return <span style={{ color: C.danger }}>↘</span>;
    return <span style={{ color: C.muted }}>→</span>;
  };

  const getRiskColor = (risk) => {
    if (risk === "Low") return C.teal;
    if (risk === "Moderate") return C.amber;
    if (risk === "High") return C.danger;
    return C.charcoal;
  };

  const metrics = [
    { label: "Wellness Score", value: `${data.averages.wellnessScore}/100`, trend: null, bg: C.sageL, color: C.sage },
    { label: "Mood Avg", value: `${data.averages.mood}/10`, trend: data.trends.mood, bg: C.lavL, color: C.lav },
    { label: "Energy Avg", value: `${data.averages.energy}/10`, trend: data.trends.energy, bg: C.amberL, color: C.amber },
    { label: "Stress Avg", value: `${data.averages.stress}/10`, trend: data.trends.stress, bg: C.dangerL, color: C.danger },
    { label: "Sleep Avg", value: `${data.averages.sleep}h`, trend: data.trends.sleep, bg: C.tealL, color: C.teal },
    { label: "Water Avg", value: `${data.averages.water}L`, trend: null, bg: "#E1F0F5", color: "#3B82F6" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, margin: "0 0 4px" }}>Analytics 📊</h1>
          <p style={{ color: C.muted, fontSize: "15px", margin: 0 }}>Visualize your wellness trends</p>
        </div>
        <div style={{ display: "flex", gap: "8px", background: C.white, padding: "4px", borderRadius: "10px", border: `1px solid ${C.parchment}` }}>
          {[7, 14, 30].map(d => (
            <button
              key={d}
              onClick={() => setDays(d)}
              style={{
                padding: "6px 12px",
                border: "none",
                borderRadius: "6px",
                background: days === d ? C.sage : "transparent",
                color: days === d ? C.white : C.muted,
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
            >
              {d}d
            </button>
          ))}
        </div>
      </div>

      {data.totalLogs === 0 ? (
        <Card style={{ textAlign: "center", padding: "48px 20px" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📈</div>
          <h3 style={{ fontSize: "18px", color: C.ink, marginBottom: "8px" }}>Not enough data yet</h3>
          <p style={{ color: C.muted, margin: 0 }}>Complete some daily check-ins to see your analytics dashboard.</p>
        </Card>
      ) : (
        <>
          <div style={{ display: "flex", gap: "20px", marginBottom: "24px" }}>
            <Card style={{ flex: 1, background: `linear-gradient(135deg, ${getRiskColor(data.burnoutRisk)}15, ${C.white})`, border: `1px solid ${getRiskColor(data.burnoutRisk)}40` }}>
              <div style={{ fontSize: "13px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>
                Burnout Risk Assessment
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span style={{ fontSize: "32px", fontWeight: 800, color: getRiskColor(data.burnoutRisk) }}>
                  {data.burnoutRisk}
                </span>
                <span style={{ fontSize: "14px", color: C.muted, fontWeight: 500 }}>
                  Based on recent stress and sleep patterns
                </span>
              </div>
            </Card>
            <Card style={{ width: "200px", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: "32px", fontWeight: 800, color: C.ink, lineHeight: 1 }}>{data.totalLogs}</div>
              <div style={{ fontSize: "13px", color: C.muted, fontWeight: 500, marginTop: "8px" }}>Check-ins Logged</div>
            </Card>
          </div>

          <h2 style={{ fontSize: "18px", fontWeight: 600, color: C.ink, margin: "0 0 16px" }}>Averages ({days} days)</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "32px" }}>
            {metrics.map((m, i) => (
              <Card key={i}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: m.bg, display: "flex", alignItems: "center", justifyContent: "center", color: m.color, fontSize: "18px", fontWeight: 700 }}>
                    {m.value.split('/')[0].replace('h', '').replace('L', '')}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "13px", color: C.muted, fontWeight: 500, marginBottom: "4px" }}>{m.label}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "20px", fontWeight: 700, color: C.ink }}>{m.value}</span>
                      {m.trend && (
                        <span style={{ fontSize: "14px", fontWeight: 600, display: "flex", alignItems: "center" }}>
                          {renderTrendIcon(m.trend)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <Card>
            <h3 style={{ fontSize: "16px", fontWeight: 600, color: C.ink, margin: "0 0 20px" }}>Wellness History</h3>
            <div style={{ height: "200px", display: "flex", alignItems: "flex-end", gap: "8px", paddingTop: "20px" }}>
              {data.chartData.map((d, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", position: "relative", group: "chart-bar" }}>
                  <div 
                    title={`Score: ${d.wellnessScore}\nDate: ${new Date(d.date).toLocaleDateString()}`}
                    style={{ 
                      width: "100%", 
                      maxWidth: "40px",
                      height: `${d.wellnessScore}%`, 
                      background: `linear-gradient(0deg, ${C.sageL}, ${C.sage})`, 
                      borderRadius: "6px 6px 0 0",
                      transition: "height 0.5s ease",
                      cursor: "pointer"
                    }} 
                  />
                  <div style={{ fontSize: "10px", color: C.muted, transform: "rotate(-45deg)", whiteSpace: "nowrap", marginTop: "10px" }}>
                     {new Date(d.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
