import express from "express";
import { addCulture, getCultures } from "../controllers/cultureController.js";

const router = express.Router();

router.post("/", addCulture);
router.get("/", getCultures);

export default router;
