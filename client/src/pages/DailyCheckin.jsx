import { useState } from "react";
import api from "../utils/api";

import Card from "../components/Card";
import InputField from "../components/InputField";
import Btn from "../components/Btn";

export default function DailyCheckin({ onNavigate }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    mood: 5,
    energy: 5,
    stress: 5,
    sleepHours: 7,
    waterIntake: 2,
    exerciseDuration: 0,
    journalEntry: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "journalEntry" ? value : Number(value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const demoResult = {
        wellnessScore: 84,
        burnoutRisk: "Low",
        dayWord: "Balanced",
        conclusion:
          "Your wellness indicators are healthy and stable.",
        recommendation:
          "Continue hydration, sleep consistency, and regular exercise."
      };
      
      localStorage.setItem(
        "zcare_result",
        JSON.stringify(demoResult)
      );
      
      onNavigate("result");
    } catch (error) {
      console.error("Error submitting check-in:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="daily-checkin">
      <Card className="checkin-card">
        <h1>Daily Wellness Check-In</h1>
        <form onSubmit={handleSubmit}>
          {/* Mood Slider */}
          <div className="form-group">
            <label htmlFor="mood">
              Mood: {formData.mood}/10
            </label>
            <input
              type="range"
              id="mood"
              name="mood"
              min="1"
              max="10"
              value={formData.mood}
              onChange={handleChange}
              className="slider"
            />
          </div>

          {/* Energy Slider */}
          <div className="form-group">
            <label htmlFor="energy">
              Energy: {formData.energy}/10
            </label>
            <input
              type="range"
              id="energy"
              name="energy"
              min="1"
              max="10"
              value={formData.energy}
              onChange={handleChange}
              className="slider"
            />
          </div>

          {/* Stress Slider */}
          <div className="form-group">
            <label htmlFor="stress">
              Stress: {formData.stress}/10
            </label>
            <input
              type="range"
              id="stress"
              name="stress"
              min="1"
              max="10"
              value={formData.stress}
              onChange={handleChange}
              className="slider"
            />
          </div>

          {/* Sleep Hours */}
          <div className="form-group">
            <label htmlFor="sleepHours">Sleep Hours</label>
            <input
              type="number"
              id="sleepHours"
              name="sleepHours"
              min="0"
              max="12"
              step="0.5"
              value={formData.sleepHours}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          {/* Water Intake */}
          <div className="form-group">
            <label htmlFor="waterIntake">Water Intake (Liters)</label>
            <input
              type="number"
              id="waterIntake"
              name="waterIntake"
              min="0"
              max="10"
              step="0.5"
              value={formData.waterIntake}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          {/* Exercise Duration */}
          <div className="form-group">
            <label htmlFor="exerciseDuration">Exercise Duration (minutes)</label>
            <input
              type="number"
              id="exerciseDuration"
              name="exerciseDuration"
              min="0"
              max="300"
              step="5"
              value={formData.exerciseDuration}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          {/* Journal Entry */}
          <div className="form-group">
            <label htmlFor="journalEntry">Journal Reflection</label>
            <textarea
              id="journalEntry"
              name="journalEntry"
              rows="5"
              placeholder="Write your thoughts and feelings..."
              value={formData.journalEntry}
              onChange={handleChange}
              className="textarea"
            />
          </div>

          <Btn 
            type="submit" 
            disabled={loading}
            className="submit-btn"
          >
            {loading ? "Submitting..." : "Submit Check-In"}
          </Btn>
        </form>
      </Card>
    </div>
  );
}
