# Jenkins CI/CD Pipelines

This repository provides two Jenkins declarative pipelines:

- `Jenkinsfile.service`: CI/CD for the multi-tier hello-world service.
- `Jenkinsfile.infra`: CI/CD for Terraform infrastructure.

## Service Pipeline (`Jenkinsfile.service`)

Stages:

1. Checkout
2. Secret scan (`gitleaks`)
3. Backend smoke test
4. Docker Compose integration smoke test
5. Build frontend/backend/worker images
6. Push images to registry
7. Manual approval for staging/production
8. Deploy stage (replace placeholder commands with your platform-specific deploy logic)

Parameters:

- `TARGET_ENV`: `dev|test|perf|staging|production`
- `IMAGE_TAG`: optional override (default: `GIT_COMMIT`)
- `RUN_DEPLOY`: whether to run deployment

Required Jenkins credential:

- `docker-registry-creds` (username/password)

## Infra Pipeline (`Jenkinsfile.infra`)

Stages:

1. Checkout
2. Secret scan (`gitleaks`)
3. `terraform fmt -check`
4. `terraform init`
5. `terraform validate`
6. OPA policy check
7. `terraform plan`
8. Manual approval for staging/production
9. `terraform apply` (optional)

Parameters:

- `TARGET_ENV`: `dev|test|perf|staging|production`
- `RUN_APPLY`: whether to apply plan

## Jenkins Agent Requirements

- `docker`
- `docker compose`
- `terraform`
- `node` + `npm`
- optional: `gitleaks`
- optional: `opa`

## Recommended Job Setup

- Create two Pipeline jobs:
  - `deployment-demo-service` -> script path: `Jenkinsfile.service`
  - `deployment-demo-infra` -> script path: `Jenkinsfile.infra`
