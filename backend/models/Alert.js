import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: String,
  severity: { type: String, enum: ["low", "medium", "high"], default: "low" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Alert", alertSchema);
