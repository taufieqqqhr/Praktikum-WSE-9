const weatherService = require("../services/weather.service");

exports.getWeatherByCity = async (req, res, next) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        status: "error",
        message: "Query parameter 'city' is required"
      });
    }

    const data = await weatherService.getWeatherByCity(city);
    res.json({
      status: "success",
      data
    });
  } catch (error) {
    next(error);
  }
};
