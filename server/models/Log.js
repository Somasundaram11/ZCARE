const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    mood: { type: Number, min: 1, max: 10, required: true },
    energy: { type: Number, min: 1, max: 10, required: true },
    stress: { type: Number, min: 1, max: 10, required: true },
    sleep: { type: Number, min: 0, max: 24, required: true },
    water: { type: Number, min: 0, max: 10, required: true },
    exercise: { type: Number, min: 0, max: 300, required: true },
    gratitude: { type: String, default: "" },
    journal: { type: String, default: "" },
    wellnessScore: { type: Number, min: 0, max: 100, default: 0 },
    aiReport: {
      dayClassification: { type: String, default: "" },
      sentiment: { type: String, default: "" },
      burnoutRisk: { type: String, default: "" },
      summary: { type: String, default: "" },
      recommendations: [{ type: String }],
      emotion: { type: String, default: "" },
    },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Compound index for efficient queries
logSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model("Log", logSchema);
