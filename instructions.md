# Home Assignment – Backend Engineer

## Overview

- You've inherited a Python backend called **SkyPulse**
- SkyPulse is a mobile app backend that returns "outdoor activity scores" based on weather and air quality
- Your job: migrate it to Node.js and make it production-ready
- Original code is in `/original`
- Time estimate: ~2 hours
- AI tools expected — we're evaluating your judgment, not typing speed. Note which ones you used in your README.

**Production context:**
- The `user_preferences` table has 2M+ rows in production
- This is a live service

---

## Step 1 – Migrate to Node.js

Rewrite the backend in **Node.js** (TypeScript optional).

- Keep the API contract identical (same endpoints, same request/response format)
- The original code works, but it wasn't written for production. Your job is to migrate it **and** make it production-ready.

We care more about what you improve than whether you used TypeScript or picked the "right" framework.

## Step 2 – Containerize

Create a Dockerfile and docker-compose.yml that runs your rewritten backend.

- `docker compose up` should run the service on port 3000

Basic is fine. We're not evaluating Docker expertise.

## Step 3 – Infrastructure as Code

- Write Terraform to provision a DigitalOcean Droplet that can run Docker
- Must pass `terraform validate` and `terraform plan`
- You don't need to run `apply` — we will

Boilerplate is fine.

**Expected Deployment Flow:**

1. `terraform apply` → provisions the Droplet
2. SSH into the Droplet
3. Clone the repo
4. `docker compose up`
5. Service is live

## Step 4 – Documentation

Create a clear README that explains:

1. **How to run locally**
2. **How to deploy**
3. **Every change you made from the original code and why.** If you kept something unchanged, we assume you thought it was production-ready as-is.
4. **AI tools you used**

## Submission

The GitHub repository submission must include the following structure:

```
/original/          # The original Python code (don't modify)
/src/               # Your Node.js rewrite
/terraform/         # Terraform configuration
Dockerfile
docker-compose.yml
README.md
```

---

## Original App Info

### Requirements
- Python 3.10+
- [uv](https://github.com/astral-sh/uv)

### How to Run
```bash
# Generate the SQLite database (once)
uv run python seed_db.py

# Start the server
uv run python app.py
```
- Server runs at `http://localhost:3000`

### Example Request
```bash
curl "http://localhost:3000/api/v1/activity-score?lat=40.71&lon=-74.01"
```

### Database Schema
```sql
CREATE TABLE user_preferences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    location_id TEXT NOT NULL,
    preference_type TEXT NOT NULL,
    preference_value TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```
- The seed script creates a small dataset for local development
- In production, the `user_preferences` table has 2M+ rows
