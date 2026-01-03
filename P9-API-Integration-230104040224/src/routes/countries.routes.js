const express = require("express");
const router = express.Router();
const countriesController = require("../controllers/countries.controller.js");

router.get("/", countriesController.getAllCountries);
router.get("/region/:region", countriesController.getCountriesByRegion);
router.get("/name/:name", countriesController.getCountryByName);

module.exports = router;
