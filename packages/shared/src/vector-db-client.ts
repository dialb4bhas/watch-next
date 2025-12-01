/**
 * Vector DB Client (Pinecone)
 * Handles movie embeddings and similarity search
 */

import type { Movie } from './schemas';

export interface VectorDBConfig {
  apiKey: string;
  environment: string;
  indexName: string;
}

export interface MovieVector {
  id: string;
  values: number[];
  metadata: {
    title: string;
    year: number;
    language: string;
    genres: string[];
    tags: string[];
    ottFlags: Record<string, boolean>;
  };
}

export interface SimilarityResult {
  id: string;
  score: number;
  metadata: MovieVector['metadata'];
}

export class VectorDBClient {
  private config: VectorDBConfig;
  private baseUrl: string;

  constructor(config: VectorDBConfig) {
    this.config = config;
    this.baseUrl = `https://${config.indexName}-${config.environment}.svc.pinecone.io`;
  }

  async upsertVectors(vectors: MovieVector[]): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/vectors/upsert`, {
        method: 'POST',
        headers: {
          'Api-Key': this.config.apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vectors,
          namespace: 'movies',
        }),
      });

      if (!response.ok) {
        throw new Error(`Pinecone upsert failed: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Vector upsert error:', error);
      throw error;
    }
  }

  async query(
    vector: number[],
    topK: number = 10,
    filter?: Record<string, any>
  ): Promise<SimilarityResult[]> {
    try {
      const response = await fetch(`${this.baseUrl}/query`, {
        method: 'POST',
        headers: {
          'Api-Key': this.config.apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vector,
          topK,
          includeMetadata: true,
          namespace: 'movies',
          filter,
        }),
      });

      if (!response.ok) {
        throw new Error(`Pinecone query failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data.matches || [];
    } catch (error) {
      console.error('Vector query error:', error);
      throw error;
    }
  }

  async deleteVectors(ids: string[]): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/vectors/delete`, {
        method: 'POST',
        headers: {
          'Api-Key': this.config.apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ids,
          namespace: 'movies',
        }),
      });

      if (!response.ok) {
        throw new Error(`Pinecone delete failed: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Vector delete error:', error);
      throw error;
    }
  }
}

// Singleton instance
let vectorDBInstance: VectorDBClient | null = null;

export function initVectorDB(config: VectorDBConfig): VectorDBClient {
  vectorDBInstance = new VectorDBClient(config);
  return vectorDBInstance;
}

export function getVectorDB(): VectorDBClient {
  if (!vectorDBInstance) {
    throw new Error('VectorDB not initialized. Call initVectorDB() first.');
  }
  return vectorDBInstance;
}
