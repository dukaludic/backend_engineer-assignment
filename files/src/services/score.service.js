const calculateOutdoorScore = (weather, airQuality) => {
  let score = 100;

  const current = weather.current_weather || {};
  const temp = current.temperature || 20;
  const wind = current.windspeed || 0;

  if (temp < 10 || temp > 32) {
    score -= 30;
  } else if (temp < 15 || temp > 28) {
    score -= 15;
  }

  if (wind > 30) {
    score -= 25;
  } else if (wind > 20) {
    score -= 10;
  }

  const currentAq = airQuality.current || {};
  const pm25 = currentAq.pm2_5 || 0;
  const pm10 = currentAq.pm10 || 0;

  if (pm25 > 50) {
    score -= 30;
  } else if (pm25 > 25) {
    score -= 15;
  } else if (pm25 > 15) {
    score -= 5;
  }

  if (pm10 > 100) {
    score -= 20;
  } else if (pm10 > 50) {
    score -= 10;
  }

  return Math.max(0, Math.min(100, score));
};

module.exports = {
  calculateOutdoorScore,
};
