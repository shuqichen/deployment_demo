# Infrastructure Design

```mermaid
flowchart TB
  ALB[Application Load Balancer]
  subgraph VPC[VPC]
    subgraph PUB[Public Subnets]
      ALB
    end
    subgraph PRI[Private Subnets]
      ECS[ECS Fargate Service]
      RDS[(RDS PostgreSQL)]
      CACHE[(ElastiCache Redis)]
    end
  end
  ALB --> ECS
  ECS --> RDS
  ECS --> CACHE
  ECS --> S3[(S3 Bucket)]
```

## Notes

- Public traffic enters via ALB only.
- Application and data tiers run in private subnets.
- Security groups allow least-privilege traffic between components.
