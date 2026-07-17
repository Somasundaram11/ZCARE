const express = require("express");
const Log = require("../models/Log");
const Journal = require("../models/Journal");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

// ─── GET ANALYTICS SUMMARY ───
router.get("/summary", async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const since = new Date();
    since.setDate(since.getDate() - days);

    const logs = await Log.find({
      userId: req.user._id,
      date: { $gte: since },
    }).sort({ date: 1 });

    if (logs.length === 0) {
      return res.json({
        days,
        totalLogs: 0,
        averages: { mood: 0, energy: 0, stress: 0, sleep: 0, water: 0, exercise: 0, wellnessScore: 0 },
        trends: { mood: "stable", energy: "stable", stress: "stable", sleep: "stable" },
        burnoutRisk: "Low",
        chartData: [],
      });
    }

    // Calculate averages
    const sum = logs.reduce(
      (acc, l) => ({
        mood: acc.mood + l.mood,
        energy: acc.energy + l.energy,
        stress: acc.stress + l.stress,
        sleep: acc.sleep + l.sleep,
        water: acc.water + l.water,
        exercise: acc.exercise + l.exercise,
        wellnessScore: acc.wellnessScore + l.wellnessScore,
      }),
      { mood: 0, energy: 0, stress: 0, sleep: 0, water: 0, exercise: 0, wellnessScore: 0 }
    );

    const count = logs.length;
    const averages = {
      mood: +(sum.mood / count).toFixed(1),
      energy: +(sum.energy / count).toFixed(1),
      stress: +(sum.stress / count).toFixed(1),
      sleep: +(sum.sleep / count).toFixed(1),
      water: +(sum.water / count).toFixed(1),
      exercise: +(sum.exercise / count).toFixed(1),
      wellnessScore: +(sum.wellnessScore / count).toFixed(1),
    };

    // Calculate trends (compare first half vs second half)
    const mid = Math.floor(count / 2);
    const firstHalf = logs.slice(0, mid || 1);
    const secondHalf = logs.slice(mid || 1);

    function avgOf(arr, key) {
      return arr.reduce((s, l) => s + l[key], 0) / (arr.length || 1);
    }

    function trend(key) {
      const diff = avgOf(secondHalf, key) - avgOf(firstHalf, key);
      if (Math.abs(diff) < 0.5) return "stable";
      return diff > 0 ? "improving" : "declining";
    }

    const trends = {
      mood: trend("mood"),
      energy: trend("energy"),
      stress: trend("stress"),
      sleep: trend("sleep"),
    };

    // Burnout risk assessment
    let burnoutRisk = "Low";
    if (averages.stress >= 8 && averages.sleep <= 5) burnoutRisk = "Critical";
    else if (averages.stress >= 7 && averages.energy <= 4) burnoutRisk = "High";
    else if (averages.stress >= 6 || averages.sleep <= 6) burnoutRisk = "Moderate";

    // Chart data
    const chartData = logs.map((l) => ({
      date: l.date,
      mood: l.mood,
      energy: l.energy,
      stress: l.stress,
      sleep: l.sleep,
      wellnessScore: l.wellnessScore,
    }));

    res.json({ days, totalLogs: count, averages, trends, burnoutRisk, chartData });
  } catch (err) {
    console.error("Analytics error:", err.message);
    res.status(500).json({ error: "Failed to generate analytics" });
  }
});

module.exports = router;
