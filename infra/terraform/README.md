# Terraform Infrastructure

## What It Provisions

- Networking: VPC, public/private subnets, IGW, NAT, routing
- Load balancing: Application Load Balancer
- Compute: ECS Fargate service
- Data stores: RDS PostgreSQL, ElastiCache Redis, S3 bucket

## Usage

1. Set AWS credentials.
2. Update sensitive values in target tfvars file.
3. Run:
   - `terraform init`
   - `terraform plan -var-file=environments/<env>.tfvars`
   - `terraform apply -var-file=environments/<env>.tfvars`

## Environment Files

- `environments/dev.tfvars`
- `environments/test.tfvars`
- `environments/perf.tfvars`
- `environments/staging.tfvars`
- `environments/production.tfvars`
