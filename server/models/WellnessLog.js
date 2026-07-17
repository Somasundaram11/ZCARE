const mongoose = require("mongoose");

const wellnessLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  mood: Number,
  energy: Number,
  stress: Number,
  sleepHours: Number,
  waterIntake: Number,
  exerciseDuration: Number,

  journalEntry: String,

  wellnessScore: Number,
  dayWord: String,
  conclusion: String,
  recommendation: String,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model(
  "WellnessLog",
  wellnessLogSchema
);
