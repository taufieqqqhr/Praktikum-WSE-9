const express = require("express");
const router = express.Router();
const weatherController = require("../controllers/weather.controller.js");

router.get("/", weatherController.getWeatherByCity);

module.exports = router;
