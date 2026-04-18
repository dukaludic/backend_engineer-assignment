const getAirQuality = async (lat, lon) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    process.env.THIRD_PARTY_REQUEST_TIMEOUT || 5000,
  );

  try {
    const resp = await fetch(
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5`,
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
  getAirQuality,
};
