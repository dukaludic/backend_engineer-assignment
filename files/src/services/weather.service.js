const getWeather = async (lat, lon) => {
  const resp = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
  );
  return resp.json();
};

module.exports = {
  getWeather,
};
