output "vpc_id" {
  value = module.network.vpc_id
}

output "alb_dns_name" {
  value = module.app_stack.alb_dns_name
}

output "rds_endpoint" {
  value = module.app_stack.rds_endpoint
}

output "redis_endpoint" {
  value = module.app_stack.redis_endpoint
}

output "s3_bucket_name" {
  value = module.app_stack.s3_bucket_name
}
