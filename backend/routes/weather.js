import express from "express";
import { addWeather, getWeather } from "../controllers/weatherController.js";

const router = express.Router();

router.post("/", addWeather);
router.get("/", getWeather);

export default router;
