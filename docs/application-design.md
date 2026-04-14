# Application Design

```mermaid
flowchart LR
  U[End User] --> FE[Frontend]
  FE --> API[Backend API]
  API --> DB[(PostgreSQL)]
  API --> REDIS[(Redis)]
  API --> S3[(S3 Object Storage)]
  API --> W[Worker]
  W --> DB
  W --> REDIS
```

## Notes

- Frontend calls backend APIs through the load balancer.
- API remains stateless and scales horizontally.
- Worker handles asynchronous/background processing.
