const { getActivityScore } = require("../controllers/activity.controller");
const { getLocations } = require("../controllers/locations.controller");

const setupRoutes = (app) => {
  app.get("/api/v1/activity-score", getActivityScore);
  app.get("/api/v1/locations", getLocations);
};

module.exports = setupRoutes;
