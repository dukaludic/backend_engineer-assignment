const {
  getUserPreferences,
} = require("../repositories/userPreferences.repository");

const { getAirQuality } = require("./3rdParty/airQuality.service");
const { calculateOutdoorScore } = require("./score.service");
const { getWeather } = require("./3rdParty/weather.service");
const { saveStatistics } = require("./3rdParty/analytics.service");

const getScore = async (latNum, lonNum, userId) => {
  const [weather, airQuality, preferences] = await Promise.all([
    getWeather(latNum, lonNum),
    getAirQuality(latNum, lonNum),
    getUserPreferences(`${latNum.toFixed(2)},${lonNum.toFixed(2)}`),
  ]);

  const score = calculateOutdoorScore(weather, airQuality);

  let recommendation = "Good conditions for outdoor activities";
  if (score < 50) {
    recommendation = "Consider indoor activities today";
  } else if (score < 70) {
    recommendation =
      "Moderate conditions - light outdoor activities recommended";
  }

  saveStatistics(userId, latNum, lonNum, score);

  return {
    score: score,
    recommendation: recommendation,
    weather: {
      temperature: (weather.current_weather || {}).temperature,
      wind_speed: (weather.current_weather || {}).windspeed,
      conditions: (weather.current_weather || {}).weathercode,
    },
    air_quality: {
      pm2_5: (airQuality.current || {}).pm2_5,
      pm10: (airQuality.current || {}).pm10,
    },
  };
};

module.exports = {
  getScore,
};
