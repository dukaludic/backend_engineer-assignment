const {
  getAllLocations,
} = require("../repositories/userPreferences.repository");

const getLocations = async (req, res) => {
  try {
    const locations = await getAllLocations();
    return res.json({ locations });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  getLocations,
};
