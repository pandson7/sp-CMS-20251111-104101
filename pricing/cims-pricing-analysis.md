# Customer Information Management System (CIMS) Cost Analysis Estimate Report

## Service Overview

Customer Information Management System (CIMS) is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- Node.js 18.x runtime for Lambda functions with 512MB memory allocation
- Average Lambda execution time of 500ms per request
- DynamoDB On-Demand billing mode for variable workloads
- REST API Gateway for all API endpoints
- No caching or optimization applied initially
- Standard customer record size of 2KB including metadata
- Global Secondary Index (GSI) for email uniqueness validation

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- Development and testing environment costs
- SSL certificate costs (using AWS Certificate Manager free tier)
- Domain name registration and Route 53 hosted zone costs
- Backup and disaster recovery costs beyond standard DynamoDB features
- Custom monitoring and alerting setup costs
- Third-party integrations or external API costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | 1,000,000 requests | $0.20 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| AWS Lambda | Compute | GB-second | $0.0000166667 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| Amazon DynamoDB | Storage | GB-month (after 25GB free) | $0.25 | First 12 months: 25GB storage, 25 RCU, 25 WCU free |
| Amazon DynamoDB | Read Requests | 1,000,000 read request read requests | $0.125 | First 12 months: 25GB storage, 25 RCU, 25 WCU free |
| Amazon DynamoDB | Write Requests | 1,000,000 write request write requests | $0.625 | First 12 months: 25GB storage, 25 RCU, 25 WCU free |
| Amazon API Gateway | Api Calls | 1,000,000 requests (first 333M requests) | $3.50 | No free tier for API Gateway |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | 6 Lambda functions handling CRUD operations with 10,000 requests/month, 512MB memory, 500ms average execution time (Requests: 10,000 requests/month, Compute: 10,000 requests × 0.5s × 0.5GB = 2,500 GB-seconds/month) | Requests: $0.20/1M × 0.01M = $0.002 + Compute: $0.0000166667 × 2,500 = $0.042 = $0.044/month (within free tier for first 12 months) | $0.38 |
| Amazon DynamoDB | Single table with GSI, storing 1,000 customer records (2MB total), 5,000 read requests and 2,000 write requests per month (Storage: 2MB (well within 25GB free tier), Read Requests: 5,000 read request units/month, Write Requests: 2,000 write request units/month) | Storage: $0 (free tier) + Reads: $0.125/1M × 0.005M = $0.0006 + Writes: $0.625/1M × 0.002M = $0.00125 = $0.002/month (within free tier for first 12 months) | $0.63 |
| Amazon API Gateway | REST API with 10,000 API calls per month for CRUD operations (Api Calls: 10,000 API requests/month) | $3.50/1M × 0.01M = $0.035/month | $0.035 |
| **Total** | **All services** | **Sum of all calculations** | **$1.04/month** |

### Free Tier

Free tier information by service:
- **AWS Lambda**: First 12 months: 1M requests/month and 400,000 GB-seconds/month free
- **Amazon DynamoDB**: First 12 months: 25GB storage, 25 RCU, 25 WCU free
- **Amazon API Gateway**: No free tier for API Gateway

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | $0/month | $0/month | $0/month |
| Amazon DynamoDB | $0/month | $0/month | $1/month |
| Amazon API Gateway | $0/month | $0/month | $0/month |

### Key Cost Factors

- **AWS Lambda**: 6 Lambda functions handling CRUD operations with 10,000 requests/month, 512MB memory, 500ms average execution time
- **Amazon DynamoDB**: Single table with GSI, storing 1,000 customer records (2MB total), 5,000 read requests and 2,000 write requests per month
- **Amazon API Gateway**: REST API with 10,000 API calls per month for CRUD operations

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| AWS Lambda | $0.38 |
| Amazon DynamoDB | $0.63 |
| Amazon API Gateway | $0.04 |
| **Total Monthly Cost** | **$1** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $1/mo | $1/mo | $1/mo | $1/mo |
| Moderate | $1/mo | $1/mo | $1/mo | $1/mo |
| Rapid | $1/mo | $1/mo | $1/mo | $2/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- Development and testing environment costs
- SSL certificate costs (using AWS Certificate Manager free tier)
- Domain name registration and Route 53 hosted zone costs
- Backup and disaster recovery costs beyond standard DynamoDB features
- Custom monitoring and alerting setup costs
- Third-party integrations or external API costs

### Recommendations

#### Immediate Actions

- Start with DynamoDB On-Demand billing to handle variable workloads cost-effectively
- Use Lambda ARM-based processors (Graviton2) for 20% cost savings on compute
- Implement proper error handling and timeout configurations to avoid unnecessary Lambda charges
- Monitor DynamoDB usage patterns and consider switching to Provisioned mode if usage becomes predictable
#### Best Practices

- Enable DynamoDB Point-in-Time Recovery only if business requirements demand it ($0.20/GB-month)
- Consider API Gateway caching for frequently accessed data to reduce Lambda invocations
- Implement CloudWatch monitoring to track usage patterns and optimize resource allocation
- Use AWS CDK or CloudFormation for infrastructure as code to ensure consistent deployments
- Set up billing alerts to monitor costs as the application scales



## Cost Optimization Recommendations

### Immediate Actions

- Start with DynamoDB On-Demand billing to handle variable workloads cost-effectively
- Use Lambda ARM-based processors (Graviton2) for 20% cost savings on compute
- Implement proper error handling and timeout configurations to avoid unnecessary Lambda charges

### Best Practices

- Enable DynamoDB Point-in-Time Recovery only if business requirements demand it ($0.20/GB-month)
- Consider API Gateway caching for frequently accessed data to reduce Lambda invocations
- Implement CloudWatch monitoring to track usage patterns and optimize resource allocation

## Conclusion

By following the recommendations in this report, you can optimize your Customer Information Management System (CIMS) costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
