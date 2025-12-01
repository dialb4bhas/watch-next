import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME || 'WatchNextTable';

export const handler = async (event: any) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  try {
    const { userId, movieId, action } = JSON.parse(event.body || '{}');

    if (!userId || !movieId || !action) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required fields: userId, movieId, action' }),
      };
    }

    const timestamp = new Date().toISOString();
    
    await docClient.send(new PutCommand({
      TableName: TABLE_NAME,
      Item: {
        PK: `USER#${userId}`,
        SK: `SWIPE#${timestamp}#${movieId}`,
        GSI1PK: `MOVIE#${movieId}`,
        GSI1SK: `SWIPE#${timestamp}`,
        userId,
        movieId,
        action,
        timestamp,
        type: 'swipe',
      },
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, timestamp }),
    };
  } catch (error: any) {
    console.error('Error saving swipe:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message || 'Internal server error' }),
    };
  }
};
