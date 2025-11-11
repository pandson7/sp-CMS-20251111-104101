# Technical Design Document

## System Overview

The Customer Information Management System (CIMS) is a full-stack web application built with React frontend and Node.js backend, utilizing AWS DynamoDB for data persistence. The system follows a serverless architecture pattern using AWS Lambda functions and API Gateway for scalable, cost-effective operations.

## Architecture Components

### Frontend Layer
- **Technology**: React.js with modern hooks and functional components
- **Hosting**: Local development server (localhost)
- **UI Framework**: Native CSS with responsive design patterns
- **State Management**: React useState and useEffect hooks
- **HTTP Client**: Fetch API for backend communication

### Backend Layer
- **Runtime**: Node.js 18.x
- **Framework**: Express.js for API routing
- **Deployment**: AWS Lambda functions
- **API Gateway**: RESTful API endpoints
- **Authentication**: None (prototype system)

### Data Layer
- **Database**: Amazon DynamoDB
- **Table Design**: Single table with customer records
- **Primary Key**: Customer ID (UUID)
- **Indexes**: Global Secondary Index on email for uniqueness validation

## Data Model

### Customer Table Schema
```
Table Name: customers
Primary Key: customerId (String, UUID)
Attributes:
- customerId: String (UUID, Primary Key)
- name: String (Required)
- email: String (Required, Unique via GSI)
- phone: String (Required)
- address: String (Required)
- registrationDate: String (ISO 8601 timestamp)
- createdAt: String (ISO 8601 timestamp)
- updatedAt: String (ISO 8601 timestamp)
```

### Global Secondary Index
```
Index Name: email-index
Partition Key: email (String)
Purpose: Email uniqueness validation and search
```

## API Design

### RESTful Endpoints

#### Customer Operations
- `GET /api/customers` - Retrieve all customers (with pagination)
- `GET /api/customers/{id}` - Retrieve specific customer
- `POST /api/customers` - Create new customer
- `PUT /api/customers/{id}` - Update existing customer
- `DELETE /api/customers/{id}` - Delete customer
- `GET /api/customers/search?q={query}` - Search customers by name or email

### Request/Response Formats

#### Create Customer Request
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+1-555-0123",
  "address": "123 Main St, City, State 12345"
}
```

#### Customer Response
```json
{
  "customerId": "uuid-string",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+1-555-0123",
  "address": "123 Main St, City, State 12345",
  "registrationDate": "2024-01-15T10:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

## System Sequence Diagrams

### Create Customer Flow
```
User -> Frontend: Fill customer form and submit
Frontend -> API Gateway: POST /api/customers
API Gateway -> Lambda: Invoke create customer function
Lambda -> DynamoDB: Check email uniqueness via GSI
DynamoDB -> Lambda: Return query results
Lambda -> DynamoDB: Put new customer item (if email unique)
DynamoDB -> Lambda: Confirm item created
Lambda -> API Gateway: Return success response
API Gateway -> Frontend: HTTP 201 with customer data
Frontend -> User: Display success message
```

### Read Customers Flow
```
User -> Frontend: Navigate to customer list
Frontend -> API Gateway: GET /api/customers
API Gateway -> Lambda: Invoke list customers function
Lambda -> DynamoDB: Scan customers table
DynamoDB -> Lambda: Return customer items
Lambda -> API Gateway: Return formatted customer list
API Gateway -> Frontend: HTTP 200 with customers array
Frontend -> User: Display customer table
```

### Update Customer Flow
```
User -> Frontend: Edit customer and submit changes
Frontend -> API Gateway: PUT /api/customers/{id}
API Gateway -> Lambda: Invoke update customer function
Lambda -> DynamoDB: Get existing customer item
DynamoDB -> Lambda: Return current customer data
Lambda -> DynamoDB: Update customer item with new data
DynamoDB -> Lambda: Confirm item updated
Lambda -> API Gateway: Return success response
API Gateway -> Frontend: HTTP 200 with updated customer
Frontend -> User: Display success message
```

### Delete Customer Flow
```
User -> Frontend: Confirm customer deletion
Frontend -> API Gateway: DELETE /api/customers/{id}
API Gateway -> Lambda: Invoke delete customer function
Lambda -> DynamoDB: Delete customer item by ID
DynamoDB -> Lambda: Confirm item deleted
Lambda -> API Gateway: Return success response
API Gateway -> Frontend: HTTP 204 (No Content)
Frontend -> User: Remove customer from list and show confirmation
```

## Infrastructure as Code

### AWS CDK Stack Components
- **DynamoDB Table**: Customer data storage with GSI
- **Lambda Functions**: CRUD operation handlers
- **API Gateway**: REST API with CORS configuration
- **IAM Roles**: Lambda execution roles with DynamoDB permissions

### CDK Stack Structure
```
CIMSStack/
├── DynamoDB Table (customers)
├── Lambda Functions
│   ├── createCustomer
│   ├── getCustomers
│   ├── getCustomer
│   ├── updateCustomer
│   ├── deleteCustomer
│   └── searchCustomers
├── API Gateway (REST API)
└── IAM Roles and Policies
```

## Security Considerations

### Data Protection
- Input validation on both frontend and backend
- SQL injection prevention through DynamoDB's NoSQL nature
- XSS protection through proper data sanitization
- CORS configuration for API access control

### Error Handling
- Graceful error responses without exposing system internals
- Client-side validation with server-side verification
- Proper HTTP status codes for different scenarios
- User-friendly error messages

## Performance Considerations

### DynamoDB Optimization
- Efficient key design for fast lookups
- GSI for email uniqueness without full table scans
- Pagination for large customer lists
- Connection pooling in Lambda functions

### Frontend Optimization
- Component-based architecture for reusability
- Efficient state management to minimize re-renders
- Loading states for better user experience
- Responsive design for mobile compatibility

## Deployment Strategy

### Development Environment
- Local React development server
- AWS CDK for infrastructure deployment
- Environment-specific configuration
- Simple deployment without CI/CD pipeline

### Database Initialization
- CDK deployment creates empty DynamoDB table
- Sample data injection through dedicated Lambda function
- Database schema validation during deployment
