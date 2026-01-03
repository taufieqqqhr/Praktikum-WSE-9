const httpClient = require("../utils/httpClient");
const cache = require("../utils/cache");

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

exports.getWeatherByCity = async (city) => {
  const cacheKey = `weather_${city}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  const response = await httpClient.get(BASE_URL, {
    params: {
      q: city,
      appid: process.env.OPENWEATHER_API_KEY,
      units: "metric"
    }
  });

  cache.set(cacheKey, response.data);
  return response.data;
};
