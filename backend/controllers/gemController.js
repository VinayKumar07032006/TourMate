import Gem from "../models/Gem.js";

export const createGem = async (req, res) => {
  try {
    const gem = await Gem.create(req.body);
    res.status(201).json(gem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getGems = async (req, res) => {
  try {
    const gems = await Gem.find();
    res.json(gems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteGem = async (req, res) => {
  try {
    await Gem.findByIdAndDelete(req.params.id);
    res.json({ message: "Gem deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
