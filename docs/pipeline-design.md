# Pipeline Design

```mermaid
flowchart LR
  A[Code Push / PR] --> B[Lint + Validate]
  B --> C[Security Scan]
  C --> D[Terraform Plan]
  D --> E{Target Env}
  E -->|dev/test/perf| F[Apply Nonprod]
  E -->|staging/production| G[Manual Approval]
  G --> H[Apply Prod-like]
```

## Notes

- Infra pipeline separates plan and apply stages.
- Staging and production require manual approval through protected environments.
- Service pipeline includes quality checks, secret scan, build, and deployment stages.
