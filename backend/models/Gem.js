import mongoose from "mongoose";

const gemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  location: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Gem", gemSchema);
