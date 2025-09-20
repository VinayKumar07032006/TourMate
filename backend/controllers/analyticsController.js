import Analytics from '../models/Analytics.js';

export const addAnalytics = async (req, res) => {
  try {
    const data = await Analytics.create({ ...req.body, user: req.user.id });
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const data = await Analytics.findOne({ user: req.user.id });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
