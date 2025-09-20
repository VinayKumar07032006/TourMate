import express from "express";
import { createGem, getGems, deleteGem } from "../controllers/gemController.js";

const router = express.Router();

router.post("/", createGem);
export default router;
