const saveStatistics = async (userId, lat, lon, score) => {
  try {
    const analyticsEndpoint = process.env.ANALYTICS_ENDPOINT;
    const analyticsApiKey = process.env.ANALYTICS_API_KEY;

    await fetch(analyticsEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${analyticsApiKey}`
      },
      body: JSON.stringify({
        event: 'activity_score_calculated',
        user_id: userId,
        latitude: lat,
        longitude: lon,
        score: score,
        timestamp: new Date().toISOString()
      })
    });
  } catch (error) {
    console.error('Error saving statistics:', error.message);
  }
};

module.exports = {
  saveStatistics
};
