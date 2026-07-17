const express = require("express");
const router = express.Router();
const Log = require("../models/Log");
const { protect } = require("../middleware/auth");
const { calcWellnessScore, scoreLabel, generateWellnessReport } = require("../utils/ai");

router.post("/", protect, async (req, res) => {
  try {
    const { mood, energy, stress, sleep, water, exercise, journal, gratitude } = req.body;

    const wellnessScore = calcWellnessScore(req.body);
    const report = await generateWellnessReport(req.user?.name || "User", req.body, wellnessScore);

    const log = new Log({
      userId: req.user?._id,
      mood,
      energy,
      stress,
      sleep,
      water,
      exercise,
      journal,
      gratitude,
      wellnessScore,
      aiReport: report
    });

    await log.save();

    res.json({
      success: true,
      report: {
        score: wellnessScore,
        label: scoreLabel(wellnessScore),
        ...report
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/history", protect, async (req, res) => {
  try {
    const logs = await Log.find({ userId: req.user?._id }).sort({ date: -1 }).limit(30);
    res.json(logs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/streak", protect, async (req, res) => {
  try {
    const logs = await Log.find({ userId: req.user?._id }).sort({ date: -1 }).lean();
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (let i = 0; i < logs.length; i++) {
      const logDate = new Date(logs[i].date);
      logDate.setHours(0, 0, 0, 0);

      const diffTime = Math.abs(currentDate - logDate);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        // Logged today, continue but don't advance expected day yet
        if (i === 0) streak++;
      } else if (diffDays === 1) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else if (i === 0 && diffDays === 1) {
         streak++;
         currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    // Simplistic streak calculation: just checking if consecutive days exist backwards.
    // Let's replace with simpler streak:
    streak = 0;
    const uniqueDates = [...new Set(logs.map(l => new Date(l.date).toDateString()))];
    let checkDate = new Date();
    if (uniqueDates.includes(checkDate.toDateString())) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      checkDate.setDate(checkDate.getDate() - 1);
      if (uniqueDates.includes(checkDate.toDateString())) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        return res.json({ streak: 0 });
      }
    }
    while (uniqueDates.includes(checkDate.toDateString())) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    res.json({ streak });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
