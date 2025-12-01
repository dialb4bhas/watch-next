/**
 * Embedding Generation using Transformers.js
 * Model: all-MiniLM-L6-v2 (384 dimensions)
 */

import type { Movie } from './schemas';
import type { MovieVector } from './vector-db-client';

// Note: @xenova/transformers will be loaded dynamically
let pipeline: any = null;

async function loadPipeline() {
  if (pipeline) return pipeline;
  
  try {
    const { pipeline: createPipeline } = await import('@xenova/transformers');
    pipeline = await createPipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    return pipeline;
  } catch (error) {
    console.error('Failed to load embedding model:', error);
    throw error;
  }
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const pipe = await loadPipeline();
  const output = await pipe(text, { pooling: 'mean', normalize: true });
  return Array.from(output.data);
}

export function movieToText(movie: Movie): string {
  // Concatenate relevant fields for embedding
  return [
    movie.title,
    movie.genres.join(' '),
    movie.tags.join(' '),
    movie.shortDescription,
  ].join(' ');
}

export async function generateMovieEmbedding(movie: Movie): Promise<MovieVector> {
  const text = movieToText(movie);
  const embedding = await generateEmbedding(text);

  return {
    id: movie.id,
    values: embedding,
    metadata: {
      title: movie.title,
      year: movie.year,
      language: movie.language,
      genres: movie.genres,
      tags: movie.tags,
      ottFlags: movie.ottFlags,
    },
  };
}

export async function generateMovieEmbeddings(movies: Movie[]): Promise<MovieVector[]> {
  const vectors: MovieVector[] = [];
  
  for (const movie of movies) {
    try {
      const vector = await generateMovieEmbedding(movie);
      vectors.push(vector);
      console.log(`Generated embedding for: ${movie.title}`);
    } catch (error) {
      console.error(`Failed to generate embedding for ${movie.title}:`, error);
    }
  }
  
  return vectors;
}

// User preference embedding (aggregate from liked movies)
export function aggregateUserEmbedding(movieEmbeddings: number[][]): number[] {
  if (movieEmbeddings.length === 0) {
    throw new Error('No embeddings to aggregate');
  }

  const dimensions = movieEmbeddings[0].length;
  const aggregated = new Array(dimensions).fill(0);

  // Average all embeddings
  for (const embedding of movieEmbeddings) {
    for (let i = 0; i < dimensions; i++) {
      aggregated[i] += embedding[i];
    }
  }

  // Normalize
  const magnitude = Math.sqrt(aggregated.reduce((sum, val) => sum + val * val, 0));
  return aggregated.map(val => val / magnitude);
}
