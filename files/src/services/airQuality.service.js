const getAirQuality = async (lat, lon) => {
  const resp = await fetch(
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5`
  );
  return resp.json();
};

module.exports = {
  getAirQuality
};
