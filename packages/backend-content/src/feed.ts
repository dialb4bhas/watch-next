import { readFileSync } from 'fs';
import { join } from 'path';

const MOVIES = JSON.parse(readFileSync(join(__dirname, '../../../../data/movies-seed.json'), 'utf-8'));

export const handler = async (event: any) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  try {
    const { limit = 20 } = event.queryStringParameters || {};
    
    // Shuffle and return movies
    const shuffled = [...MOVIES].sort(() => Math.random() - 0.5);
    const feed = shuffled.slice(0, parseInt(limit));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ movies: feed }),
    };
  } catch (error: any) {
    console.error('Error fetching feed:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message || 'Internal server error' }),
    };
  }
};
