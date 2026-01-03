const countriesService = require("../services/countries.service");

exports.getAllCountries = async (req, res, next) => {
  try {
    const data = await countriesService.getAllCountries();
    res.json({
      status: "success",
      data
    });
  } catch (error) {
    next(error);
  }
};

exports.getCountriesByRegion = async (req, res, next) => {
  try {
    const { region } = req.params;
    const data = await countriesService.getCountriesByRegion(region);
    res.json({
      status: "success",
      data
    });
  } catch (error) {
    next(error);
  }
};

exports.getCountryByName = async (req, res, next) => {
  try {
    const { name } = req.params;
    const data = await countriesService.getCountryByName(name);
    res.json({
      status: "success",
      data
    });
  } catch (error) {
    next(error);
  }
};
