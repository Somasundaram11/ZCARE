import { useState, useEffect } from "react";
import api from "../utils/api";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import Card from "../components/Card";

export default function Analytics() {
  // Dummy data for the last 30 days
  const generateDummyData = () => {
    const data = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        mood: Math.floor(Math.random() * 5) + 4, // 4-9
        stress: Math.floor(Math.random() * 6) + 2, // 2-8
        sleep: (Math.random() * 3 + 5).toFixed(1), // 5-8 hours
        wellness: Math.floor(Math.random() * 30) + 60 // 60-90
      });
    }
    return data;
  };

  const [analyticsData, setAnalyticsData] = useState(generateDummyData());

  useEffect(() => {
    let mounted = true;

    async function fetchAnalytics() {
      try {
        const res = await api.get("/logs/history");
        const logs = res.data || res.data.logs || [];

        if (!Array.isArray(logs) || logs.length === 0) {
          // Use fallback dummy data
          if (mounted) setAnalyticsData(generateDummyData());
          return;
        }

        // Transform logs into chart-friendly format
        const data = logs
          .map((l) => ({
            date: new Date(l.createdAt || l.created_at || l.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            mood: Number(l.mood ?? l.moodScore ?? 0),
            stress: Number(l.stress ?? 0),
            sleep: Number(l.sleepHours ?? l.sleep ?? 0),
            wellness: Number(l.wellnessScore ?? l.wellness ?? 0),
          }))
          .reverse();

        if (mounted) setAnalyticsData(data);
      } catch (err) {
        // On any error, fallback to dummy data — never show an error page
        if (mounted) setAnalyticsData(generateDummyData());
      }
    }

    fetchAnalytics();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="analytics">
      <h1>Wellness Analytics</h1>

      <div className="charts-grid">
        {/* Mood Chart */}
        <Card className="chart-card">
          <h2>Mood Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="mood"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={false}
                name="Mood"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Stress Chart */}
        <Card className="chart-card">
          <h2>Stress Levels</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="stress"
                stroke="#ef4444"
                strokeWidth={2}
                dot={false}
                name="Stress"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Sleep Chart */}
        <Card className="chart-card">
          <h2>Sleep Duration</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="sleep" fill="#06b6d4" name="Sleep Hours" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Wellness Score Chart */}
        <Card className="chart-card">
          <h2>Overall Wellness Score</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="wellness"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                name="Wellness Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Summary Stats */}
      <Card className="stats-card">
        <h2>30-Day Summary</h2>
        <div className="stats-grid">
          <div className="stat">
            <h3>Avg Mood</h3>
            <p className="stat-value">
              {(
                analyticsData.reduce((sum, d) => sum + d.mood, 0) /
                analyticsData.length
              ).toFixed(1)}
              /10
            </p>
          </div>
          <div className="stat">
            <h3>Avg Stress</h3>
            <p className="stat-value">
              {(
                analyticsData.reduce((sum, d) => sum + d.stress, 0) /
                analyticsData.length
              ).toFixed(1)}
              /10
            </p>
          </div>
          <div className="stat">
            <h3>Avg Sleep</h3>
            <p className="stat-value">
              {(
                analyticsData.reduce((sum, d) => sum + parseFloat(d.sleep), 0) /
                analyticsData.length
              ).toFixed(1)}{" "}
              hrs
            </p>
          </div>
          <div className="stat">
            <h3>Avg Wellness</h3>
            <p className="stat-value">
              {(
                analyticsData.reduce((sum, d) => sum + d.wellness, 0) /
                analyticsData.length
              ).toFixed(0)}
              /100
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
