import express from "express";
import { addBusiness, getBusinesses } from "../controllers/economyController.js";

const router = express.Router();

router.post("/", addBusiness);
router.get("/", getBusinesses);

export default router;
