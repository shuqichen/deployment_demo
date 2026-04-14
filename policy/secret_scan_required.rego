package cicd.secret_scan

deny[msg] {
  not input.pipeline.has_secret_scan
  msg := "secret scanning step is missing from pipeline"
}
