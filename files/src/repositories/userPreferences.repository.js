const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.resolve(__dirname, "../../../", "skypulse.db");
const db = new sqlite3.Database(dbPath);

const getUserPreferences = (locationId) => {
  return new Promise((resolve, reject) => {
    db.all(
      "SELECT preference_type, preference_value FROM user_preferences WHERE location_id = ?",
      [locationId],
      (err, rows) => {
        if (err) return reject(err);
        resolve(rows || []);
      },
    );
  });
};

const getAllLocations = (limit, offset) => {
  return new Promise((resolve, reject) => {
    db.all(
      "SELECT DISTINCT location_id FROM user_preferences LIMIT ? OFFSET ?",
      [limit, offset],
      (err, rows) => {
        if (err) return reject(err);
        resolve((rows || []).map((row) => row.location_id));
      },
    );
  });
};

module.exports = {
  getUserPreferences,
  getAllLocations,
};
