import mongoose from "mongoose";

const economySchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  location: String,
  contact: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Economy", economySchema);
