const mongoose = require("mongoose");

const journalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, default: "Untitled" },
    content: { type: String, required: true },
    mood: { type: String, default: "" },
    analysis: {
      sentiment: { type: String, default: "" },
      confidence: { type: Number, default: 0 },
      emotion: { type: String, default: "" },
      summary: { type: String, default: "" },
      suggestion: { type: String, default: "" },
    },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

journalSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model("Journal", journalSchema);
