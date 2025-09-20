import Weather from "../models/Weather.js";

export const addWeather = async (req, res) => {
  try {
    const weather = await Weather.create(req.body);
    res.status(201).json(weather);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getWeather = async (req, res) => {
  try {
    const weather = await Weather.find();
    res.json(weather);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
