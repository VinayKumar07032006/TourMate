import Blockchain from "../models/Blockchain.js";
import crypto from "crypto";

// Generate SHA256 hash
const generateHash = (data) => {
  return crypto.createHash("sha256").update(data).digest("hex");
};

export const addRecord = async (req, res) => {
  try {
    const { data } = req.body;
    if (!data) return res.status(400).json({ message: "Data is required" });

    const hash = generateHash(data);
    const record = await Blockchain.create({ data, hash });
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const verifyRecord = async (req, res) => {
  try {
    const { data } = req.body;
    if (!data) return res.status(400).json({ message: "Data is required" });

    const hash = generateHash(data);
    const exists = await Blockchain.findOne({ hash });

    if (exists) {
      res.json({ valid: true, message: "Record is verified on blockchain" });
    } else {
      res.json({ valid: false, message: "Record not found" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRecords = async (req, res) => {
  try {
    const records = await Blockchain.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
