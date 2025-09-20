import Economy from "../models/Economy.js";

export const addBusiness = async (req, res) => {
  try {
    const business = await Economy.create(req.body);
    res.status(201).json(business);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getBusinesses = async (req, res) => {
  try {
    const businesses = await Economy.find();
    res.json(businesses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
