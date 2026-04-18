const { getScore } = require("../services/activity.service");
const {
  getAllLocations,
} = require("../repositories/userPreferences.repository");

const getActivityScore = async (req, res) => {
  const lat = req.query.lat;
  const lon = req.query.lon;
  const userId = req.query.user_id;

  if (!lat || !lon) {
    return res.status(400).json({ error: "lat and lon are required" });
  }

  const latNum = parseFloat(lat);
  const lonNum = parseFloat(lon);

  if (isNaN(latNum) || isNaN(lonNum)) {
    return res.status(400).json({ error: "lat and lon must be numbers" });
  }

  try {
    const data = await getScore(latNum, lonNum, userId);
    return res.json(data);
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  getActivityScore,
};
