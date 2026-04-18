const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config({quiet: true});

const app = express();

// Analytics configuration
const ANALYTICS_API_KEY = process.env.ANALYTICS_API_KEY
const ANALYTICS_ENDPOINT = process.env.ANALYTICS_ENDPOINT
const DB_PATH = process.env.DB_PATH

const requiredEnv = ["DB_PATH", "ANALYTICS_API_KEY", "ANALYTICS_ENDPOINT"];

requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    console.error(`Missing required env variable: ${key}`);
    process.exit(1);
  }
});

/**
 * Get database connection
 */
const getDb = () => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) reject(err);
      else resolve(db);
    });
  });
};

/**
 * Save usage statistics to analytics service
 */
const saveStatistics = async (userId, lat, lon, score) => {
  try {
    await fetch(ANALYTICS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ANALYTICS_API_KEY}`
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

/**
 * Fetch current weather from Open-Meteo
 */
const getWeather = async (lat, lon) => {
  const resp = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
  );
  return resp.json();
};

/**
 * Fetch air quality data from Open-Meteo
 */
const getAirQuality = async (lat, lon) => {
  const resp = await fetch(
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5`
  );
  return resp.json();
};

/**
 * Calculate outdoor activity score (0-100)
 */
const calculateOutdoorScore = (weather, airQuality) => {
  let score = 100;

  // Weather factors
  const current = weather.current_weather || {};
  const temp = current.temperature || 20;
  const wind = current.windspeed || 0;

  // Temperature penalty (ideal: 18-24°C)
  if (temp < 10 || temp > 32) {
    score -= 30;
  } else if (temp < 15 || temp > 28) {
    score -= 15;
  }

  // Wind penalty
  if (wind > 30) {
    score -= 25;
  } else if (wind > 20) {
    score -= 10;
  }

  // Air quality factors
  const currentAq = airQuality.current || {};
  const pm25 = currentAq.pm2_5 || 0;
  const pm10 = currentAq.pm10 || 0;

  // PM2.5 penalty (WHO guideline: <15 μg/m³)
  if (pm25 > 50) {
    score -= 30;
  } else if (pm25 > 25) {
    score -= 15;
  } else if (pm25 > 15) {
    score -= 5;
  }

  // PM10 penalty
  if (pm10 > 100) {
    score -= 20;
  } else if (pm10 > 50) {
    score -= 10;
  }

  return Math.max(0, Math.min(100, score));
};

/**
 * GET /api/v1/activity-score
 * Calculate outdoor activity score for given coordinates
 */
app.get('/api/v1/activity-score', async (req, res) => {
    console.log("usa")


  const lat = req.query.lat;
  const lon = req.query.lon;
  const userId = req.query.user_id;

      

  if (!lat || !lon) {
    return res.status(400).json({ error: 'lat and lon are required' });
  }

  try {
    const latNum = parseFloat(lat);
    const lonNum = parseFloat(lon);

    if (isNaN(latNum) || isNaN(lonNum)) {
      return res.status(400).json({ error: 'lat and lon must be numbers' });
    }



    const weather = await getWeather(latNum, lonNum);
    const airQuality = await getAirQuality(latNum, lonNum);

    // Calculate base score
    const score = calculateOutdoorScore(weather, airQuality);

    const db = await getDb();
    const preferences = await new Promise((resolve, reject) => {
      db.all(
        'SELECT preference_type, preference_value FROM user_preferences WHERE location_id = ?',
        [`${latNum.toFixed(2)},${lonNum.toFixed(2)}`],
        (err, rows) => {
          db.close();
          if (err) reject(err);
          else resolve(rows || []);
        }
      );
    });

    // Apply user preference adjustments
    let recommendation = 'Good conditions for outdoor activities';
    if (score < 50) {
      recommendation = 'Consider indoor activities today';
    } else if (score < 70) {
      recommendation = 'Moderate conditions - light outdoor activities recommended';
    }

    // Save statistics to analytics
    saveStatistics(userId, latNum, lonNum, score);

    const response = res.json({
      score: score,
      recommendation: recommendation,
      weather: {
        temperature: (weather.current_weather || {}).temperature,
        wind_speed: (weather.current_weather || {}).windspeed,
        conditions: (weather.current_weather || {}).weathercode
      },
      air_quality: {
        pm2_5: (airQuality.current || {}).pm2_5,
        pm10: (airQuality.current || {}).pm10
      }
    });

    console.log(response)
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/v1/locations
 * List all tracked locations
 */
app.get('/api/v1/locations', async (req, res) => {
  try {
    const db = await getDb();
    const locations = await new Promise((resolve, reject) => {
      db.all(
        'SELECT DISTINCT location_id FROM user_preferences LIMIT 100',
        (err, rows) => {
          db.close();
          if (err) reject(err);
          else resolve((rows || []).map(row => row.location_id));
        }
      );
    });

    return res.json({ locations });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;
