const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    role: { type: String, enum: ["user", "ai"], required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

chatSchema.index({ userId: 1, createdAt: 1 });

module.exports = mongoose.model("Chat", chatSchema);
