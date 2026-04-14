# OPA Policy as Code

## Policies

- `approval_required.rego`: requires explicit approval for staging/production deployments.
- `secret_scan_required.rego`: requires secret-scanning in pipelines.

## Local Evaluation Examples

- `opa eval -d policy/approval_required.rego -i policy/examples/approval-input.json "data.cicd.approval.deny"`
- `opa eval -d policy/secret_scan_required.rego -i policy/examples/secret-scan-input.json "data.cicd.secret_scan.deny"`
