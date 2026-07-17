import { useState } from "react";
import { C } from "../utils/tokens";
import Card from "../components/Card";
import Btn from "../components/Btn";
import api from "../utils/api";
import { calcWellnessScore, scoreLabel, scoreColor } from "../utils/wellness";

const STEPS = [
  { key: "mood", label: "How's your mood today?", icon: "😊", min: 1, max: 10, unit: "/10" },
  { key: "energy", label: "What's your energy level?", icon: "⚡", min: 1, max: 10, unit: "/10" },
  { key: "stress", label: "How stressed are you?", icon: "😤", min: 1, max: 10, unit: "/10", invert: true },
  { key: "sleep", label: "Hours of sleep last night?", icon: "🌙", min: 0, max: 12, unit: "h", step: 0.5 },
  { key: "water", label: "Water intake (liters)?", icon: "💧", min: 0, max: 5, unit: "L", step: 0.5 },
  { key: "exercise", label: "Exercise (minutes)?", icon: "🏃", min: 0, max: 120, unit: "min", step: 5 },
];

export default function CheckIn({ onNavigate }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ mood: 7, energy: 7, stress: 4, sleep: 7, water: 2, exercise: 30, gratitude: "", journal: "" });
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentStep = STEPS[step];
  const isSliderPhase = step < STEPS.length;
  const isGratitudePhase = step === STEPS.length;
  const isJournalPhase = step === STEPS.length + 1;
  const isComplete = step === STEPS.length + 2;

  const previewScore = calcWellnessScore(data);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const demoReport = {
        score: previewScore || 84,
        burnoutRisk: "Low",
        dayClassification: "Balanced",
        summary: "Your wellness indicators are healthy and stable.",
        recommendations: [
          "Continue hydration, sleep consistency, and regular exercise."
        ],
        sentiment: "Positive",
        label: scoreLabel(previewScore || 84)
      };
      setReport(demoReport);
      setStep(STEPS.length + 2);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (isComplete && report) {
    return (
      <div>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "56px", marginBottom: "12px" }}>🎉</div>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, margin: "0 0 8px" }}>Check-In Complete!</h1>
          <p style={{ color: C.muted, fontSize: "15px" }}>Here's your AI-powered wellness report</p>
        </div>

        {/* Score */}
        <Card style={{ textAlign: "center", marginBottom: "20px", background: `linear-gradient(135deg, ${C.white}, ${scoreColor(report.score)}10)` }}>
          <div style={{ fontSize: "64px", fontWeight: 800, color: scoreColor(report.score) }}>{report.score}</div>
          <div style={{ fontSize: "16px", fontWeight: 600, color: scoreColor(report.score) }}>{report.label}</div>
        </Card>

        {/* Report details */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "20px" }}>
          {[
            { label: "Sentiment", value: report.sentiment, bg: C.lavL, color: C.lav },
            { label: "Day Type", value: report.dayClassification, bg: C.tealL, color: C.teal },
            { label: "Burnout Risk", value: report.burnoutRisk, bg: report.burnoutRisk === "Low" ? C.tealL : C.dangerL, color: report.burnoutRisk === "Low" ? C.teal : C.danger },
          ].map((item, i) => (
            <Card key={i} style={{ textAlign: "center", padding: "16px" }}>
              <div style={{ fontSize: "11px", color: C.muted, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "6px" }}>{item.label}</div>
              <div style={{ padding: "6px 12px", borderRadius: "8px", background: item.bg, color: item.color, fontSize: "14px", fontWeight: 600, display: "inline-block" }}>
                {item.value}
              </div>
            </Card>
          ))}
        </div>

        {report.summary && (
          <Card style={{ marginBottom: "20px" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 600, color: C.ink, margin: "0 0 8px" }}>AI Summary</h3>
            <p style={{ color: C.muted, fontSize: "14px", lineHeight: 1.6, margin: 0 }}>{report.summary}</p>
          </Card>
        )}

        {report.recommendations?.length > 0 && (
          <Card style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 600, color: C.ink, margin: "0 0 12px" }}>🎯 Recommendations</h3>
            {report.recommendations.map((rec, i) => (
              <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "6px", background: C.sageL, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, color: C.sage, flexShrink: 0 }}>
                  {i + 1}
                </div>
                <p style={{ color: C.charcoal, fontSize: "14px", margin: 0, lineHeight: 1.5 }}>{rec}</p>
              </div>
            ))}
          </Card>
        )}

        <div style={{ display: "flex", gap: "12px" }}>
          <Btn onClick={() => onNavigate("dashboard")} style={{ flex: 1 }}>Go to Dashboard</Btn>
          <Btn variant="secondary" onClick={() => onNavigate("coach")} style={{ flex: 1 }}>Talk to AI Coach</Btn>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, margin: "0 0 4px" }}>Daily Check-In ✨</h1>
        <p style={{ color: C.muted, fontSize: "15px", margin: 0 }}>Track your wellness in 60 seconds</p>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ fontSize: "12px", color: C.muted, fontWeight: 500 }}>Step {step + 1} of {STEPS.length + 2}</span>
          <span style={{ fontSize: "12px", color: C.sage, fontWeight: 600 }}>Score Preview: {previewScore}</span>
        </div>
        <div style={{ height: "6px", borderRadius: "3px", background: C.parchment }}>
          <div
            style={{
              height: "100%",
              borderRadius: "3px",
              background: `linear-gradient(90deg, ${C.sage}, ${C.teal})`,
              width: `${((step + 1) / (STEPS.length + 2)) * 100}%`,
              transition: "width 0.4s ease",
            }}
          />
        </div>
      </div>

      <Card style={{ marginBottom: "24px" }}>
        {isSliderPhase && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>{currentStep.icon}</div>
            <h2 style={{ fontSize: "20px", fontWeight: 600, color: C.ink, marginBottom: "24px" }}>{currentStep.label}</h2>

            <div style={{ fontSize: "56px", fontWeight: 800, color: currentStep.invert ? (data[currentStep.key] >= 7 ? C.danger : data[currentStep.key] >= 4 ? C.amber : C.teal) : scoreColor(data[currentStep.key] * 10), marginBottom: "16px" }}>
              {data[currentStep.key]}{currentStep.unit}
            </div>

            <input
              type="range"
              min={currentStep.min}
              max={currentStep.max}
              step={currentStep.step || 1}
              value={data[currentStep.key]}
              onChange={(e) => setData((p) => ({ ...p, [currentStep.key]: parseFloat(e.target.value) }))}
              style={{ width: "100%", maxWidth: "400px", accentColor: C.sage }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", maxWidth: "400px", margin: "8px auto 0", fontSize: "12px", color: C.muted }}>
              <span>{currentStep.min}{currentStep.unit}</span>
              <span>{currentStep.max}{currentStep.unit}</span>
            </div>
          </div>
        )}

        {isGratitudePhase && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <div style={{ fontSize: "48px", marginBottom: "8px" }}>🙏</div>
              <h2 style={{ fontSize: "20px", fontWeight: 600, color: C.ink }}>What are you grateful for today?</h2>
            </div>
            <textarea
              id="checkin-gratitude"
              value={data.gratitude}
              onChange={(e) => setData((p) => ({ ...p, gratitude: e.target.value }))}
              placeholder="I'm grateful for..."
              style={{
                width: "100%",
                minHeight: "100px",
                padding: "14px 16px",
                fontSize: "15px",
                fontFamily: "Inter, sans-serif",
                border: `1.5px solid ${C.parchment}`,
                borderRadius: "12px",
                background: C.cream,
                color: C.charcoal,
                resize: "vertical",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}

        {isJournalPhase && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <div style={{ fontSize: "48px", marginBottom: "8px" }}>📝</div>
              <h2 style={{ fontSize: "20px", fontWeight: 600, color: C.ink }}>Anything else on your mind?</h2>
              <p style={{ color: C.muted, fontSize: "13px" }}>Optional — this helps the AI generate a better report</p>
            </div>
            <textarea
              id="checkin-journal"
              value={data.journal}
              onChange={(e) => setData((p) => ({ ...p, journal: e.target.value }))}
              placeholder="Today I felt..."
              style={{
                width: "100%",
                minHeight: "100px",
                padding: "14px 16px",
                fontSize: "15px",
                fontFamily: "Inter, sans-serif",
                border: `1.5px solid ${C.parchment}`,
                borderRadius: "12px",
                background: C.cream,
                color: C.charcoal,
                resize: "vertical",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}
      </Card>

      {error && (
        <div style={{ background: C.dangerL, color: C.danger, padding: "10px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 500, marginBottom: "16px" }}>
          {error}
        </div>
      )}

      {/* Navigation buttons */}
      <div style={{ display: "flex", gap: "12px" }}>
        {step > 0 && (
          <Btn variant="secondary" onClick={() => setStep((s) => s - 1)} style={{ flex: 1 }}>
            ← Back
          </Btn>
        )}
        {step < STEPS.length + 1 && (
          <Btn onClick={() => setStep((s) => s + 1)} style={{ flex: 1 }}>
            Next →
          </Btn>
        )}
        {isJournalPhase && (
          <Btn onClick={handleSubmit} disabled={loading} variant="clay" style={{ flex: 1 }}>
            {loading ? "Submitting..." : "Submit Check-In ✨"}
          </Btn>
        )}
      </div>
    </div>
  );
}
