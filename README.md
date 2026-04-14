# Sr Platform Engineer Test Resources

This repository contains a complete "documentation and starter implementation" pack for the platform engineer test:

- Task 0: sample multi-tier project definition
- Task 1: Infrastructure as Code (Terraform on AWS)
- Task 2: Pipeline as Code (GitHub Actions)
- Task 3: Policy as Code (OPA/Rego)
- Task 4: Documentation as Code (architecture and pipeline diagrams)

## Repository Structure

- `service/` - sample multi-tier application architecture description
- `infra/terraform/` - modular Terraform for multi-environment deployment
- `.github/workflows/` - CI/CD pipelines for infrastructure and service
- `policy/` - OPA policies and sample evaluation inputs
- `docs/` - architecture and pipeline documentation with Mermaid diagrams

## Environments

The Terraform stack is designed for:

- `dev`
- `test`
- `perf`
- `staging`
- `production`

Each environment has its own tfvars file under `infra/terraform/environments/`.

## Quick Start

1. Configure AWS credentials.
2. Go to `infra/terraform/`.
3. Run:
   - `terraform init`
   - `terraform plan -var-file=environments/dev.tfvars`
   - `terraform apply -var-file=environments/dev.tfvars`

## Notes

- The pipelines include quality/security gates and separated plan/apply stages.
- OPA policies enforce:
  - manual approval for staging/production deployments
  - secret scanning step in pipeline
