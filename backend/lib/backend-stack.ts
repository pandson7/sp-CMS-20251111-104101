import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class CIMSStack104101 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table for customers
    const customersTable = new dynamodb.Table(this, 'CustomersTable104101', {
      tableName: 'customers-104101',
      partitionKey: { name: 'customerId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Add GSI for email uniqueness
    customersTable.addGlobalSecondaryIndex({
      indexName: 'email-index-104101',
      partitionKey: { name: 'email', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    // Lambda execution role
    const lambdaRole = new iam.Role(this, 'LambdaRole104101', {
      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('service-role/AWSLambdaBasicExecutionRole'),
      ],
    });

    // Grant DynamoDB permissions
    customersTable.grantFullAccess(lambdaRole);

    // Lambda functions
    const createCustomerFunction = new lambda.Function(this, 'CreateCustomer104101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, PutCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');
        const crypto = require('crypto');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        function generateUUID() {
          return crypto.randomUUID();
        }

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          try {
            const body = JSON.parse(event.body);
            const { name, email, phone, address } = body;

            // Validate required fields
            if (!name || !email || !phone || !address) {
              return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ error: 'All fields are required' })
              };
            }

            // Check email uniqueness
            const emailCheck = await docClient.send(new QueryCommand({
              TableName: 'customers-104101',
              IndexName: 'email-index-104101',
              KeyConditionExpression: 'email = :email',
              ExpressionAttributeValues: { ':email': email }
            }));

            if (emailCheck.Items && emailCheck.Items.length > 0) {
              return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ error: 'Email already exists' })
              };
            }

            const customerId = generateUUID();
            const now = new Date().toISOString();
            
            const customer = {
              customerId,
              name,
              email,
              phone,
              address,
              registrationDate: now,
              createdAt: now,
              updatedAt: now
            };

            await docClient.send(new PutCommand({
              TableName: 'customers-104101',
              Item: customer
            }));

            return {
              statusCode: 201,
              headers,
              body: JSON.stringify(customer)
            };
          } catch (error) {
            console.error('Error:', error);
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error', details: error.message })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomersFunction = new lambda.Function(this, 'GetCustomers104101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          try {
            const result = await docClient.send(new ScanCommand({
              TableName: 'customers-104101'
            }));

            return {
              statusCode: 200,
              headers,
              body: JSON.stringify(result.Items || [])
            };
          } catch (error) {
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomerFunction = new lambda.Function(this, 'GetCustomer104101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, GetCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          try {
            const customerId = event.pathParameters.id;

            const result = await docClient.send(new GetCommand({
              TableName: 'customers-104101',
              Key: { customerId }
            }));

            if (!result.Item) {
              return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'Customer not found' })
              };
            }

            return {
              statusCode: 200,
              headers,
              body: JSON.stringify(result.Item)
            };
          } catch (error) {
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const updateCustomerFunction = new lambda.Function(this, 'UpdateCustomer104101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, UpdateCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          try {
            const customerId = event.pathParameters.id;
            const body = JSON.parse(event.body);
            const { name, email, phone, address } = body;

            // Check if customer exists
            const existing = await docClient.send(new GetCommand({
              TableName: 'customers-104101',
              Key: { customerId }
            }));

            if (!existing.Item) {
              return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'Customer not found' })
              };
            }

            const now = new Date().toISOString();

            const result = await docClient.send(new UpdateCommand({
              TableName: 'customers-104101',
              Key: { customerId },
              UpdateExpression: 'SET #name = :name, email = :email, phone = :phone, address = :address, updatedAt = :updatedAt',
              ExpressionAttributeNames: { '#name': 'name' },
              ExpressionAttributeValues: {
                ':name': name,
                ':email': email,
                ':phone': phone,
                ':address': address,
                ':updatedAt': now
              },
              ReturnValues: 'ALL_NEW'
            }));

            return {
              statusCode: 200,
              headers,
              body: JSON.stringify(result.Attributes)
            };
          } catch (error) {
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const deleteCustomerFunction = new lambda.Function(this, 'DeleteCustomer104101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, DeleteCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          try {
            const customerId = event.pathParameters.id;

            // Check if customer exists
            const existing = await docClient.send(new GetCommand({
              TableName: 'customers-104101',
              Key: { customerId }
            }));

            if (!existing.Item) {
              return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'Customer not found' })
              };
            }

            await docClient.send(new DeleteCommand({
              TableName: 'customers-104101',
              Key: { customerId }
            }));

            return {
              statusCode: 204,
              headers,
              body: ''
            };
          } catch (error) {
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const searchCustomersFunction = new lambda.Function(this, 'SearchCustomers104101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          try {
            const query = event.queryStringParameters?.q || '';

            const result = await docClient.send(new ScanCommand({
              TableName: 'customers-104101',
              FilterExpression: 'contains(#name, :query) OR contains(email, :query)',
              ExpressionAttributeNames: { '#name': 'name' },
              ExpressionAttributeValues: { ':query': query }
            }));

            return {
              statusCode: 200,
              headers,
              body: JSON.stringify(result.Items || [])
            };
          } catch (error) {
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    // API Gateway
    const api = new apigateway.RestApi(this, 'CustomersAPI104101', {
      restApiName: 'customers-api-104101',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    const customers = api.root.addResource('api').addResource('customers');
    const customer = customers.addResource('{id}');
    const search = customers.addResource('search');

    // API Gateway integrations
    customers.addMethod('POST', new apigateway.LambdaIntegration(createCustomerFunction));
    customers.addMethod('GET', new apigateway.LambdaIntegration(getCustomersFunction));
    customer.addMethod('GET', new apigateway.LambdaIntegration(getCustomerFunction));
    customer.addMethod('PUT', new apigateway.LambdaIntegration(updateCustomerFunction));
    customer.addMethod('DELETE', new apigateway.LambdaIntegration(deleteCustomerFunction));
    search.addMethod('GET', new apigateway.LambdaIntegration(searchCustomersFunction));

    // Output API Gateway URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL',
    });
  }
}
