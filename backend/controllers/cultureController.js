import Culture from "../models/Culture.js";

export const addCulture = async (req, res) => {
  try {
    const culture = await Culture.create(req.body);
    res.status(201).json(culture);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCultures = async (req, res) => {
  try {
    const records = await Culture.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
