# Task 0 - Hello World Multi-tier Service

This folder now contains a runnable hello-world project with a multi-tier architecture:

- `frontend` (Nginx + static page)
- `backend` (Node.js API)
- `worker` (background processor)
- `redis` (counter/cache)
- `postgres` (durable storage for worker heartbeats)

## Architecture

1. Browser hits `frontend` on port `8080`.
2. Frontend proxies `/api/*` requests to `backend`.
3. Backend reads data from Redis and PostgreSQL.
4. Worker updates Redis counter and writes heartbeat rows to PostgreSQL every 5 seconds.

## Run Locally

From `service/`:

1. `docker compose up --build`
2. Open [http://localhost:8080](http://localhost:8080)
3. Click **Refresh** to get latest API output.

## API Endpoint

- `GET /api/hello`
  - returns:
    - hello message
    - Redis counter
    - database current time
    - latest worker heartbeat

## Mapping to Task Requirements

- Multi-tier project: implemented in this folder.
- Infrastructure in `infra/terraform` can host the backend tier and data tiers on cloud services.
