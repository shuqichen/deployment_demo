const express = require("express");
const { createClient } = require("redis");
const { Pool } = require("pg");

const app = express();
const port = Number(process.env.PORT || 3000);

const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

const pgPool = new Pool({
  host: process.env.POSTGRES_HOST || "localhost",
  port: Number(process.env.POSTGRES_PORT || 5432),
  database: process.env.POSTGRES_DB || "appdb",
  user: process.env.POSTGRES_USER || "appuser",
  password: process.env.POSTGRES_PASSWORD || "apppass",
});

async function init() {
  redisClient.on("error", (err) => {
    console.error("Redis error:", err.message);
  });
  await redisClient.connect();

  await pgPool.query(`
    CREATE TABLE IF NOT EXISTS worker_heartbeats (
      id SERIAL PRIMARY KEY,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

app.get("/health", async (_, res) => {
  res.json({ status: "ok" });
});

app.get("/api/hello", async (_, res) => {
  try {
    const counterRaw = (await redisClient.get("hello_counter")) || "0";
    const dbTimeResult = await pgPool.query("SELECT NOW() AS current_time");
    const latestBeat = await pgPool.query(
      "SELECT message, created_at FROM worker_heartbeats ORDER BY id DESC LIMIT 1"
    );

    res.json({
      message: "Hello from the backend API",
      counter: Number(counterRaw),
      databaseTime: dbTimeResult.rows[0].current_time,
      latestWorkerHeartbeat: latestBeat.rows[0] || null,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

init()
  .then(() => {
    app.listen(port, () => {
      console.log(`Backend listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Startup failed:", error.message);
    process.exit(1);
  });
