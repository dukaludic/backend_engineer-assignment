const express = require("express");
const setupRoutes = require("./routes/routes");
require("dotenv").config({ quiet: true });

const app = express();

const requiredEnv = ["DB_PATH", "ANALYTICS_API_KEY", "ANALYTICS_ENDPOINT"];

requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    console.error(`Missing required env variable: ${key}`);
    process.exit(1);
  }
});

setupRoutes(app);

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;
