import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { z } from 'zod';

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME!;

const OnboardingSchema = z.object({
  userId: z.string(),
  languages: z.array(z.string()).min(1),
  vibes: z.array(z.string()).min(3).max(5),
  moodAnswers: z.record(z.string()),
});

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  'Content-Type': 'application/json',
};

// POST /profile/onboarding - Save onboarding results
export const save: APIGatewayProxyHandler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    const validated = OnboardingSchema.parse(body);

    const timestamp = new Date().toISOString();
    const item = {
      PK: `USER#${validated.userId}`,
      SK: 'ONBOARDING',
      ...validated,
      completed: true,
      completedAt: timestamp,
      updatedAt: timestamp,
    };

    await ddb.send(new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'Onboarding saved successfully' }),
    };
  } catch (error: any) {
    console.error('Onboarding save error:', error);
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: error.message || 'Invalid request' }),
    };
  }
};

// GET /profile/onboarding - Retrieve onboarding data
export const get: APIGatewayProxyHandler = async (event) => {
  try {
    const userId = event.pathParameters?.userId;
    if (!userId) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'userId required' }),
      };
    }

    const result = await ddb.send(new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        PK: `USER#${userId}`,
        SK: 'ONBOARDING',
      },
    }));

    if (!result.Item) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Onboarding not found' }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result.Item),
    };
  } catch (error: any) {
    console.error('Onboarding get error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message || 'Failed to retrieve onboarding' }),
    };
  }
};

// PUT /profile/onboarding - Update (for retakes)
export const update: APIGatewayProxyHandler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    const validated = OnboardingSchema.parse(body);

    const timestamp = new Date().toISOString();

    await ddb.send(new UpdateCommand({
      TableName: TABLE_NAME,
      Key: {
        PK: `USER#${validated.userId}`,
        SK: 'ONBOARDING',
      },
      UpdateExpression: 'SET languages = :languages, vibes = :vibes, moodAnswers = :moodAnswers, updatedAt = :updatedAt',
      ExpressionAttributeValues: {
        ':languages': validated.languages,
        ':vibes': validated.vibes,
        ':moodAnswers': validated.moodAnswers,
        ':updatedAt': timestamp,
      },
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'Onboarding updated successfully' }),
    };
  } catch (error: any) {
    console.error('Onboarding update error:', error);
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: error.message || 'Invalid request' }),
    };
  }
};
