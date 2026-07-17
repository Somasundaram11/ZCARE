const express = require("express");
const Chat = require("../models/Chat");
const { protect } = require("../middleware/auth");
const { coachChat } = require("../utils/ai");

const router = express.Router();

router.use(protect);

// ─── SEND MESSAGE TO AI COACH ───
router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Save user message
    await Chat.create({ userId: req.user._id, role: "user", text: message });

    // Get recent chat history for context
    const history = await Chat.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    // Get AI response
    const aiResponse = await coachChat(req.user.name, message, history.reverse());

    // Save AI response
    const aiMsg = await Chat.create({ userId: req.user._id, role: "ai", text: aiResponse });

    res.json({ reply: aiResponse, message: aiMsg });
  } catch (err) {
    console.error("Chat error:", err.message);
    res.status(500).json({ error: "Failed to get AI response" });
  }
});

// ─── GET CHAT HISTORY ───
router.get("/", async (req, res) => {
  try {
    const messages = await Chat.find({ userId: req.user._id })
      .sort({ createdAt: 1 })
      .limit(50);

    res.json({ messages });
  } catch (err) {
    console.error("Get chat error:", err.message);
    res.status(500).json({ error: "Failed to fetch chat history" });
  }
});

// ─── CLEAR CHAT HISTORY ───
router.delete("/", async (req, res) => {
  try {
    await Chat.deleteMany({ userId: req.user._id });
    res.json({ message: "Chat history cleared" });
  } catch (err) {
    console.error("Clear chat error:", err.message);
    res.status(500).json({ error: "Failed to clear chat" });
  }
});

module.exports = router;
