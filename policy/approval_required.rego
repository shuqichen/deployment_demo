package cicd.approval

deny[msg] {
  some i
  env := input.jobs[i].environment
  env == "staging" or env == "production"
  not input.jobs[i].requires_approval
  msg := sprintf("approval step is required for %s", [env])
}
