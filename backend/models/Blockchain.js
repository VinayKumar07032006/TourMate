import mongoose from "mongoose";

const blockchainSchema = new mongoose.Schema({
  data: { type: String, required: true },   // original info (e.g., transaction, certificate, etc.)
  hash: { type: String, required: true },   // SHA256 hash
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Blockchain", blockchainSchema);
