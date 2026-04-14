const { createClient } = require("redis");
const { Pool } = require("pg");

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

async function setup() {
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

async function tick() {
  const count = await redisClient.incr("hello_counter");
  const msg = `worker tick ${count}`;
  await pgPool.query(
    "INSERT INTO worker_heartbeats(message) VALUES($1)",
    [msg]
  );
  console.log(`Heartbeat written: ${msg}`);
}

async function main() {
  await setup();
  await tick();
  setInterval(tick, 5000);
}

main().catch((error) => {
  console.error("Worker failed:", error.message);
  process.exit(1);
});
