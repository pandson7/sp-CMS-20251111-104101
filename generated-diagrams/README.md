# Customer Information Management System - AWS Architecture Diagrams

## Overview
This document contains the AWS architecture diagrams generated for the Customer Information Management System (CIMS) based on the technical design specification.

## Generated Diagrams

### 1. High-Level Architecture (`cims-architecture.png`)
- **Purpose**: Shows the overall system architecture with main components
- **Components**:
  - User interface (Customer)
  - Frontend Layer (React.js App)
  - API Gateway
  - Backend Lambda Functions (Create, Get, Update, Delete, Search)
  - Database Layer (DynamoDB with Email GSI)

### 2. Detailed Data Flow (`cims-detailed-flow.png`)
- **Purpose**: Illustrates detailed data flow and API endpoints
- **Components**:
  - User Interface layer with web browser
  - Frontend React components (Customer Form, List, Search)
  - Specific API Gateway endpoints for each operation
  - Individual Lambda functions mapped to operations
  - DynamoDB table structure with GSI

### 3. AWS Infrastructure (`cims-infrastructure.png`)
- **Purpose**: Shows the AWS infrastructure and deployment architecture
- **Components**:
  - Development environment setup
  - AWS Cloud infrastructure
  - IAM roles and permissions
  - CDK stack for Infrastructure as Code
  - Serverless compute architecture

## Architecture Highlights

### Serverless Design
- **API Gateway**: RESTful API endpoints with CORS configuration
- **Lambda Functions**: Individual functions for each CRUD operation
- **DynamoDB**: NoSQL database with Global Secondary Index for email uniqueness

### Key Features
- **Scalability**: Serverless architecture automatically scales with demand
- **Cost-Effective**: Pay-per-use model for Lambda and DynamoDB
- **Security**: IAM roles for proper access control
- **Performance**: GSI for efficient email-based queries

### Data Model
- **Primary Table**: `customers` with UUID primary key
- **GSI**: `email-index` for email uniqueness validation and search
- **Attributes**: customerId, name, email, phone, address, timestamps

## API Endpoints
- `GET /api/customers` - List all customers
- `GET /api/customers/{id}` - Get specific customer
- `POST /api/customers` - Create new customer
- `PUT /api/customers/{id}` - Update existing customer
- `DELETE /api/customers/{id}` - Delete customer
- `GET /api/customers/search?q={query}` - Search customers

## Deployment
The system uses AWS CDK for Infrastructure as Code, enabling:
- Consistent deployments across environments
- Version-controlled infrastructure
- Automated resource provisioning
- Easy rollback capabilities

## Files Generated
1. `cims-architecture.png` - High-level system architecture
2. `cims-detailed-flow.png` - Detailed data flow diagram
3. `cims-infrastructure.png` - AWS infrastructure diagram
4. `README.md` - This documentation file

All diagrams are stored in: `/home/pandson/echo-architect-artifacts/sp-CMS-20251111-104101/generated-diagrams/`
