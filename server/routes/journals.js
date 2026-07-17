const express = require("express");
const Journal = require("../models/Journal");
const { protect } = require("../middleware/auth");
const { analyzeJournal } = require("../utils/ai");

const router = express.Router();

router.use(protect);

// ─── CREATE JOURNAL ENTRY ───
router.post("/", async (req, res) => {
  try {
    const { title, content, mood } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ error: "Journal content is required" });
    }

    // AI analysis for entries longer than 20 characters
    let analysis = null;
    if (content.length > 20) {
      analysis = await analyzeJournal(content);
    }

    const journal = await Journal.create({
      userId: req.user._id,
      title: title || "Untitled",
      content,
      mood: mood || "",
      analysis: analysis || {},
    });

    res.status(201).json({ journal, analysis });
  } catch (err) {
    console.error("Create journal error:", err.message);
    res.status(500).json({ error: "Failed to save journal entry" });
  }
});

// ─── GET USER JOURNALS ───
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    const filter = { userId: req.user._id };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const journals = await Journal.find(filter).sort({ date: -1 });
    res.json({ journals });
  } catch (err) {
    console.error("Get journals error:", err.message);
    res.status(500).json({ error: "Failed to fetch journals" });
  }
});

module.exports = router;
