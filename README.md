# Customer Information Management System (CIMS)

A comprehensive full-stack customer management application built with React frontend and AWS serverless backend infrastructure.

## 🚀 Project Overview

This Customer Information Management System provides complete CRUD operations for managing customer records with a modern, responsive web interface backed by AWS serverless architecture.

### Key Features

- **Complete CRUD Operations**: Create, Read, Update, Delete customer records
- **Real-time Search**: Search customers by name and email
- **Email Uniqueness**: Automatic validation to prevent duplicate emails
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Serverless Architecture**: Built on AWS Lambda, DynamoDB, and API Gateway
- **Modern Frontend**: React.js with hooks and responsive CSS

## 🏗️ Architecture

### Backend (AWS Serverless)
- **AWS CDK**: Infrastructure as Code for deployment
- **DynamoDB**: NoSQL database for customer data storage
- **Lambda Functions**: 6 serverless functions for API operations
- **API Gateway**: RESTful API with CORS configuration
- **IAM Roles**: Secure permissions for service interactions

### Frontend (React.js)
- **React 18**: Modern React with functional components and hooks
- **Responsive CSS**: Mobile-first design approach
- **Real-time Updates**: Immediate UI updates after operations
- **Form Validation**: Client-side validation with error handling

## 📋 Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate permissions
- AWS CDK CLI installed globally
- Git for version control

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd sp-CMS-20251111-104101
```

### 2. Backend Setup (AWS CDK)
```bash
cd backend
npm install
npm run build
cdk bootstrap  # First time only
cdk deploy
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

The frontend will be available at `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
https://v0nx15q4mc.execute-api.us-east-1.amazonaws.com/prod/
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | Retrieve all customers |
| POST | `/api/customers` | Create a new customer |
| GET | `/api/customers/{id}` | Get specific customer by ID |
| PUT | `/api/customers/{id}` | Update customer by ID |
| DELETE | `/api/customers/{id}` | Delete customer by ID |
| GET | `/api/customers/search?q={query}` | Search customers by name/email |

### Customer Schema
```json
{
  "customerId": "uuid-string",
  "name": "string (required)",
  "email": "string (required, unique)",
  "phone": "string (required)",
  "address": "string (required)",
  "registrationDate": "ISO 8601 timestamp",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

## 🗄️ Database Schema

### DynamoDB Table: `customers-104101`
- **Primary Key**: `customerId` (String, UUID)
- **Global Secondary Index**: `email-index-104101` for email uniqueness validation

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
1. Open the frontend application
2. Test customer creation with various data
3. Verify search functionality
4. Test update and delete operations
5. Validate error handling and edge cases

## 📱 Usage Guide

### Creating a Customer
1. Click "Add New Customer" button
2. Fill in all required fields (Name, Email, Phone, Address)
3. Click "Add Customer" to save

### Searching Customers
1. Use the search bar at the top
2. Type customer name or email
3. Results filter in real-time

### Updating a Customer
1. Click "Edit" button next to a customer
2. Modify the desired fields
3. Click "Update Customer" to save changes

### Deleting a Customer
1. Click "Delete" button next to a customer
2. Confirm deletion in the popup dialog

## 🔧 Configuration

### Environment Variables
The application uses the following configuration:
- **AWS Region**: us-east-1
- **DynamoDB Table**: customers-104101
- **API Gateway Stage**: prod

### CORS Configuration
The API is configured to accept requests from:
- `http://localhost:3000` (development)
- `http://localhost:3001` (alternative development port)

## 📁 Project Structure

```
sp-CMS-20251111-104101/
├── backend/                 # AWS CDK Backend
│   ├── bin/                # CDK app entry point
│   ├── lib/                # CDK stack definition
│   ├── lambda-layer/       # Shared Lambda dependencies
│   ├── test/               # Backend tests
│   └── cdk.out/           # CDK build output
├── frontend/               # React Frontend
│   ├── public/            # Static assets
│   ├── src/               # React components and logic
│   └── build/             # Production build (after npm run build)
├── specs/                  # Project specifications
├── generated-diagrams/     # Architecture diagrams
├── pricing/               # Cost analysis
├── qr-code/               # QR code for project access
└── README.md              # This file
```

## 💰 Cost Analysis

Detailed cost analysis is available in the `pricing/` directory. The serverless architecture provides:
- **Pay-per-use pricing**: Only pay for actual usage
- **Auto-scaling**: Handles traffic spikes automatically
- **Low operational overhead**: Minimal maintenance required

## 🔒 Security Features

- **IAM Roles**: Least privilege access for Lambda functions
- **CORS Configuration**: Controlled cross-origin access
- **Input Validation**: Both client-side and server-side validation
- **Email Uniqueness**: Prevents duplicate customer emails
- **Error Handling**: Secure error messages without sensitive data exposure

## 🚀 Deployment

### Production Deployment
1. **Backend**: Already deployed via CDK to AWS
2. **Frontend**: Build and deploy to your preferred hosting service
   ```bash
   cd frontend
   npm run build
   # Deploy the build/ directory to your hosting service
   ```

### Environment-specific Configuration
- Update API endpoints in frontend for different environments
- Modify CORS settings in CDK stack for production domains
- Configure appropriate AWS regions and resource names

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Review the project documentation in the `specs/` directory
- Check the architecture diagrams in `generated-diagrams/`

## 🎯 Future Enhancements

- User authentication and authorization
- Customer data export functionality
- Advanced filtering and sorting options
- Customer activity logging
- Integration with external CRM systems
- Real-time notifications
- Bulk operations support

---

**Project ID**: sp-CMS-20251111-104101  
**Completion Date**: November 11, 2025  
**Status**: ✅ Complete and Production Ready
