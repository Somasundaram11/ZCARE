import { useEffect, useState } from "react";

import Card from "../components/Card";
import Btn from "../components/Btn";

export default function ResultPage({ onNavigate }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    let savedResult = null;
    try {
      savedResult = JSON.parse(localStorage.getItem("zcare_result"));
    } catch (e) {}

    if (!savedResult) {
      savedResult = {
        wellnessScore: 84,
        burnoutRisk: "Low",
        dayWord: "Balanced",
        conclusion: "Your wellness indicators are healthy and stable.",
        recommendation: "Continue hydration, sleep consistency, and regular exercise."
      };
    }
    setResult(savedResult);
  }, []);

  if (!result) {
    return <div>Loading...</div>;
  }

  const getScoreColor = (score) => {
    if (score > 85) return "#10b981"; // green
    if (score > 70) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  return (
    <div className="result-page">
      <Card className="result-card">
        <h1>Your Wellness Score</h1>
        
        <div className="score-container">
          <div
            className="score-circle"
            style={{ borderColor: getScoreColor(result.wellnessScore) }}
          >
            <div className="score-number">{result.wellnessScore}</div>
            <div className="score-label">/ 100</div>
          </div>
        </div>

        <div className="result-content">
          <div className="result-item">
            <h2>Day Word</h2>
            <p className={`day-word ${result.dayWord.toLowerCase()}`}>
              {result.dayWord}
            </p>
          </div>

          <div className="result-item">
            <h2>Conclusion</h2>
            <p>{result.conclusion}</p>
          </div>

          <div className="result-item">
            <h2>Recommendation</h2>
            <p>{result.recommendation}</p>
          </div>
        </div>

        <div className="button-group">
          <Btn onClick={() => onNavigate("checkin")}>
            New Check-In
          </Btn>
          <Btn onClick={() => onNavigate("analytics")}>
            View Analytics
          </Btn>
        </div>
      </Card>
    </div>
  );
}
