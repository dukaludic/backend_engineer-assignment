const saveStatistics = async (userId, lat, lon, score) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    process.env.THIRD_PARTY_REQUEST_TIMEOUT || 5000,
  );

  try {
    const analyticsEndpoint = process.env.ANALYTICS_ENDPOINT;
    const analyticsApiKey = process.env.ANALYTICS_API_KEY;

    await fetch(analyticsEndpoint, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${analyticsApiKey}`,
      },
      body: JSON.stringify({
        event: "activity_score_calculated",
        user_id: userId,
        latitude: lat,
        longitude: lon,
        score: score,
        timestamp: new Date().toISOString(),
      }),
    });
    clearTimeout(timeoutId);
  } catch (error) {
    clearTimeout(timeoutId);
    console.error("Error saving statistics:", error.message);
  }
};

module.exports = {
  saveStatistics,
};
