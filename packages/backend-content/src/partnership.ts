import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { z } from 'zod';

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME!;

const PartnershipSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  company: z.string().min(1),
  message: z.string().optional(),
});

export const handler: APIGatewayProxyHandler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  try {
    const body = JSON.parse(event.body || '{}');
    const validated = PartnershipSchema.parse(body);

    const timestamp = new Date().toISOString();
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const item = {
      PK: `PARTNERSHIP#${id}`,
      SK: `METADATA`,
      ...validated,
      createdAt: timestamp,
      GSI1PK: 'PARTNERSHIP',
      GSI1SK: timestamp,
    };

    await ddb.send(new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'Partnership request submitted successfully' }),
    };
  } catch (error: any) {
    console.error('Partnership error:', error);
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: error.message || 'Invalid request' }),
    };
  }
};
