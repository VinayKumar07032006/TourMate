import mongoose from "mongoose";

const cultureSchema = new mongoose.Schema({
  user: { type: String, required: true },
  activity: String,
  location: String,
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Culture", cultureSchema);
