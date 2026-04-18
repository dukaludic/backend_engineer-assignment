require('dotenv').config({quiet: true});

const BASE = `http://${process.env.HOST}:${process.env.PORT}`

async function testActivityScore() {
  const res = await fetch(`${BASE}/api/v1/activity-score?lat=40.71&lon=-74.01`);
  const data = await res.json();

  console.log("Testing /activity-score...");

  if (typeof data.score !== "number") {
    console.error("❌ score missing or not a number");
  }

  if (!data.recommendation) {
    console.error("❌ recommendation missing");
  }

  if (!data.weather) {
    console.error("❌ weather missing");
  }

  if (!data.air_quality) {
    console.error("❌ air_quality missing");
  }

  if (!data.weather?.temperature) {
    console.error("❌ weather.temperature missing");
  }

  if (!data.air_quality?.pm2_5) {
    console.error("❌ pm2_5 missing");
  }

  console.log("✅ activity-score structure checked\n");
}

async function testErrors() {
  const res = await fetch(`${BASE}/api/v1/activity-score`);
  if (res.status !== 400) {
    console.error("❌ Expected 400 for missing params");
  } else {
    console.log("✅ error handling OK");
  }
}

async function testLocations() {
  const res = await fetch(`${BASE}/api/v1/locations`);
  const data = await res.json();

  if (!Array.isArray(data.locations)) {
    console.error("❌ locations should be array");
  } else {
    console.log("✅ locations endpoint OK");
  }
}

async function run() {
  await testActivityScore();
  await testErrors();
  await testLocations();
}

run();