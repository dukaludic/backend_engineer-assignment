const {
  getAllLocations,
} = require("../repositories/userPreferences.repository");

const getLocations = async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = Math.min(parseInt(req.query.limit) || 100, 1000);

  if (offset < 0 || limit < 1) {
    return res.status(400).json({
      error:
        "Invalid pagination parameters. offset must be >= 0 and limit must be >= 1",
    });
  }

  try {
    const locations = await getAllLocations(limit, offset);
    return res.json({ locations });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  getLocations,
};
