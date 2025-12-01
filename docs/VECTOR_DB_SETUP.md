# Vector DB Setup Guide (Pinecone)

## Why Vector DB from Day 1?

- **Better recommendations**: Semantic similarity, not just keyword matching
- **Cold start problem**: Works for new users without history
- **Scalability**: Efficient similarity search at scale
- **Personalization**: Map user preferences to movie embeddings

## Step 1: Sign Up for Pinecone

1. Go to [pinecone.io](https://www.pinecone.io/)
2. Sign up for free tier (1M vectors, 100 queries/day)
3. Create a new project

## Step 2: Create Index

In Pinecone console:

1. Click "Create Index"
2. **Index Name**: `watchnext-movies`
3. **Dimensions**: `384` (for all-MiniLM-L6-v2 model)
4. **Metric**: `cosine`
5. **Pod Type**: `starter` (free tier)
6. Click "Create Index"

## Step 3: Get API Key

1. Go to "API Keys" in Pinecone console
2. Copy your API key
3. Note your environment (e.g., `gcp-starter`)

## Step 4: Configure Environment

Create `.env` in project root:

```bash
PINECONE_API_KEY=your_api_key_here
PINECONE_ENVIRONMENT=gcp-starter
PINECONE_INDEX=watchnext-movies
```

## Step 5: Install Dependencies

```bash
cd packages/shared
pnpm install
```

This installs `@xenova/transformers` for embedding generation.

## Step 6: Generate Embeddings

```bash
# From project root
npx tsx scripts/generate-embeddings.ts
```

This will:
1. Load 10 movies from `data/movies-seed.json`
2. Generate 384-dim embeddings using all-MiniLM-L6-v2
3. Upload to Pinecone
4. Test similarity search

Expected output:
```
🚀 Starting embedding generation...

📚 Loading movies from seed data...
✅ Loaded 10 movies

🧠 Generating embeddings (this may take a few minutes)...
Generated embedding for: RRR
Generated embedding for: KGF Chapter 2
...
✅ Generated 10 embeddings

🔌 Connecting to Pinecone...
⬆️  Uploading vectors to Pinecone...
✅ Upload complete!

🔍 Testing similarity search...

Top 5 similar movies to "RRR":
1. RRR (score: 1.000)
2. Pushpa: The Rise (score: 0.856)
3. KGF Chapter 2 (score: 0.842)
4. Vikram (score: 0.798)
5. Jawan (score: 0.765)

✨ All done!
```

## Step 7: Verify in Pinecone Console

1. Go to your index in Pinecone console
2. Check "Vectors" tab
3. Should see 10 vectors with metadata

## Usage Examples

### Query Similar Movies

```typescript
import { getVectorDB, generateEmbedding } from '@watchnext/shared';

// Find movies similar to a query
const queryEmbedding = await generateEmbedding('action thriller with family emotions');
const results = await getVectorDB().query(queryEmbedding, 10);

results.forEach(result => {
  console.log(`${result.metadata.title} (${result.score})`);
});
```

### Filter by Language

```typescript
const results = await getVectorDB().query(
  userEmbedding,
  10,
  { language: { $eq: 'tamil' } }
);
```

### Filter by OTT

```typescript
const results = await getVectorDB().query(
  userEmbedding,
  10,
  { 'ottFlags.netflix': { $eq: true } }
);
```

### Personalized Recommendations

```typescript
import { aggregateUserEmbedding } from '@watchnext/shared';

// User liked these movies
const likedMovieEmbeddings = [embedding1, embedding2, embedding3];

// Generate user preference vector
const userEmbedding = aggregateUserEmbedding(likedMovieEmbeddings);

// Find similar movies
const recommendations = await getVectorDB().query(userEmbedding, 20);
```

## Embedding Model

**Model**: `all-MiniLM-L6-v2`
- **Dimensions**: 384
- **Speed**: Fast (runs in browser/Node.js)
- **Quality**: Good for semantic search
- **Size**: ~23MB

**Input**: Concatenation of:
- Movie title
- Genres
- Tags
- Short description

## Cost & Limits

### Free Tier (Starter)
- **Vectors**: 1M
- **Queries**: 100/day
- **Storage**: Included
- **Cost**: $0

### Paid Tier (when needed)
- **Vectors**: 5M
- **Queries**: Unlimited
- **Cost**: ~$70/month

### Migration Options (at scale)

**Option 1: Qdrant on EC2** (Recommended)
- Self-host on EC2 t3.medium
- Cost: ~$30/month
- Unlimited queries
- Full control

**Option 2: Amazon OpenSearch Serverless**
- Fully managed AWS service
- Vector search built-in
- Cost: ~$90+/month (minimum)
- Better AWS integration
- Consider when all-in on AWS

**Option 3: Pinecone Paid**
- Easiest (no migration)
- Cost: ~$70/month
- Unlimited queries

## Troubleshooting

### "Failed to load embedding model"
- Ensure `@xenova/transformers` is installed
- Check internet connection (model downloads on first run)
- Model cache: `~/.cache/huggingface/`

### "Pinecone upsert failed"
- Verify API key is correct
- Check index name matches
- Ensure dimensions = 384

### "Query returns no results"
- Verify vectors were uploaded (check Pinecone console)
- Check namespace = 'movies'
- Ensure index is ready (may take a few minutes after creation)

## Performance

- **Embedding generation**: ~2-3 seconds per movie
- **Batch upload**: ~1 second for 10 vectors
- **Query latency**: ~50-100ms
- **Accuracy**: Cosine similarity 0.7+ = good match

## Next Steps

1. Generate embeddings for all 500-1000 movies
2. Implement user preference tracking
3. Build recommendation API
4. Add real-time embedding updates
5. Implement A/B testing for recommendation quality
