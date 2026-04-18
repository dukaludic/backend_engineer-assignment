const getWeather = async (lat, lon) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    process.env.THIRD_PARTY_REQUEST_TIMEOUT || 5000,
  );

  try {
    const resp = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
      { signal: controller.signal },
    );
    clearTimeout(timeoutId);
    return resp.json();
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
};

module.exports = {
  getWeather,
};
