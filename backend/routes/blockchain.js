import express from "express";
import { addRecord, verifyRecord, getRecords } from "../controllers/blockchainController.js";

const router = express.Router();

router.post("/add", addRecord);       // store new data + hash
router.post("/verify", verifyRecord); // verify given data
router.get("/", getRecords);          // get all stored records

export default router;
