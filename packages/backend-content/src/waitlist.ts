import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { z } from 'zod';

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME!;

const WaitlistSchema = z.object({
  email: z.string().email(),
  languages: z.array(z.string()).min(1),
  genres: z.array(z.string()).optional(),
});

export const handler: APIGatewayProxyHandler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  try {
    const body = JSON.parse(event.body || '{}');
    const validated = WaitlistSchema.parse(body);

    const timestamp = new Date().toISOString();
    const item = {
      PK: `WAITLIST#${validated.email}`,
      SK: `METADATA`,
      email: validated.email,
      languages: validated.languages,
      genres: validated.genres || [],
      createdAt: timestamp,
      GSI1PK: 'WAITLIST',
      GSI1SK: timestamp,
    };

    await ddb.send(new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
      ConditionExpression: 'attribute_not_exists(PK)',
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'Added to waitlist successfully' }),
    };
  } catch (error: any) {
    if (error.name === 'ConditionalCheckFailedException') {
      return {
        statusCode: 409,
        headers,
        body: JSON.stringify({ error: 'Email already on waitlist' }),
      };
    }

    console.error('Waitlist error:', error);
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: error.message || 'Invalid request' }),
    };
  }
};
