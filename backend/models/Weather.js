import mongoose from "mongoose";

const weatherSchema = new mongoose.Schema({
  location: String,
  temperature: Number,
  condition: String,
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Weather", weatherSchema);
