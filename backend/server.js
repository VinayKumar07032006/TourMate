import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
import profileRoutes from "./routes/profile.js";
import analyticsRoutes from "./routes/analytics.js";
import weatherRoutes from "./routes/weather.js";
import gemRoutes from "./routes/gems.js";
import economyRoutes from "./routes/economy.js";
import cultureRoutes from "./routes/culture.js";
import blockchainRoutes from "./routes/blockchain.js";
import alertRoutes from "./routes/alerts.js";
import authRoutes from "./routes/auth.js";


// Use routes
app.use("/api/profiles", profileRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/gems", gemRoutes);
app.use("/api/economy", economyRoutes);
app.use("/api/culture", cultureRoutes);
app.use("/api/blockchain", blockchainRoutes);
app.use("/api/auth", authRoutes);

// DB connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ DB error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
