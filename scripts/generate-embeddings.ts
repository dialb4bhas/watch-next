/**
 * Script to generate embeddings for seed movies and upload to Pinecone
 * Run: npx tsx scripts/generate-embeddings.ts
 */

import { readFileSync } from 'fs';
import { join } from 'path';
import { MovieSchema } from '../packages/shared/src/schemas';
import { generateMovieEmbeddings } from '../packages/shared/src/embeddings';
import { initVectorDB } from '../packages/shared/src/vector-db-client';

async function main() {
  console.log('🚀 Starting embedding generation...\n');

  const PINECONE_API_KEY = process.env.PINECONE_API_KEY;
  const PINECONE_ENVIRONMENT = process.env.PINECONE_ENVIRONMENT || 'gcp-starter';
  const PINECONE_INDEX = process.env.PINECONE_INDEX || 'watchnext-movies';

  if (!PINECONE_API_KEY) {
    console.error('❌ PINECONE_API_KEY environment variable is required');
    process.exit(1);
  }

  console.log('📚 Loading movies from seed data...');
  const moviesPath = join(__dirname, '../data/movies-seed.json');
  const moviesData = JSON.parse(readFileSync(moviesPath, 'utf-8'));
  
  const movies = moviesData.map((m: any) => MovieSchema.parse(m));
  console.log(`✅ Loaded ${movies.length} movies\n`);

  console.log('🧠 Generating embeddings (this may take a few minutes)...');
  const vectors = await generateMovieEmbeddings(movies);
  console.log(`✅ Generated ${vectors.length} embeddings\n`);

  console.log('🔌 Connecting to Pinecone...');
  const vectorDB = initVectorDB({
    apiKey: PINECONE_API_KEY,
    environment: PINECONE_ENVIRONMENT,
    indexName: PINECONE_INDEX,
  });

  console.log('⬆️  Uploading vectors to Pinecone...');
  await vectorDB.upsertVectors(vectors);
  console.log('✅ Upload complete!\n');

  console.log('🔍 Testing similarity search...');
  const testMovie = vectors[0];
  const results = await vectorDB.query(testMovie.values, 5);
  
  console.log(`\nTop 5 similar movies to "${testMovie.metadata.title}":`);
  results.forEach((result, i) => {
    console.log(`${i + 1}. ${result.metadata.title} (score: ${result.score.toFixed(3)})`);
  });

  console.log('\n✨ All done!');
}

main().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
