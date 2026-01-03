const httpClient = require("../utils/httpClient");
const cache = require("../utils/cache");

const BASE_URL = "https://restcountries.com/v3.1";

exports.getAllCountries = async () => {
  const cacheKey = "countries_all";
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  const response = await httpClient.get(`${BASE_URL}/all?fields=name,cca2,region,capital,population,flags`);
  cache.set(cacheKey, response.data);
  return response.data;
};

exports.getCountriesByRegion = async (region) => {
  const cacheKey = `countries_region_${region}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  const response = await httpClient.get(
    `${BASE_URL}/region/${region}?fields=name,cca2,region,capital,population,flags`
  );
  cache.set(cacheKey, response.data);
  return response.data;
};

exports.getCountryByName = async (name) => {
  const cacheKey = `countries_name_${name}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  const response = await httpClient.get(
    `${BASE_URL}/name/${name}?fields=name,cca2,region,capital,population,flags`
  );
  cache.set(cacheKey, response.data);
  return response.data;
};
