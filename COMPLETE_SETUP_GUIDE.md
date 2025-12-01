# WatchNext - Complete Setup & Deployment Guide

**Last Updated:** 2025-01-15  
**Environments:** Dev, Test, Prod

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Third-Party Service Setup](#third-party-service-setup)
3. [Local Development Setup](#local-development-setup)
4. [Infrastructure Deployment](#infrastructure-deployment)
5. [Data Seeding](#data-seeding)
6. [Frontend Deployment](#frontend-deployment)
7. [Environment Variables](#environment-variables)
8. [Testing](#testing)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Tools
- **Node.js**: v18+ ([Download](https://nodejs.org/))
- **pnpm**: v8+ (`npm install -g pnpm`)
- **AWS CLI**: v2+ ([Install Guide](https://aws.amazon.com/cli/))
- **AWS CDK**: v2+ (`npm install -g aws-cdk`)
- **Git**: Latest version

### AWS Account Setup
```bash
# Configure AWS credentials
aws configure

# Verify credentials
aws sts get-caller-identity

# Bootstrap CDK (one-time per account/region)
cdk bootstrap aws://ACCOUNT-ID/REGION
```

---

## Third-Party Service Setup

### 1. Google OAuth (Required for Social Login)

**Steps:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project: "WatchNext"
3. Enable **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Application type: **Web application**
6. Authorized redirect URIs:
   - `http://localhost:5173/auth/callback` (dev)
   - `https://watchnext-dev.auth.REGION.amazoncognito.com/oauth2/idpresponse` (dev)
   - `https://watchnext-test.auth.REGION.amazoncognito.com/oauth2/idpresponse` (test)
   - `https://watchnext-prod.auth.REGION.amazoncognito.com/oauth2/idpresponse` (prod)
7. Save **Client ID** and **Client Secret**

**Environment Variables:**
```bash
export GOOGLE_CLIENT_ID="your-google-client-id"
export GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

---

### 2. Facebook OAuth (Required for Social Login)

**Steps:**
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app: "WatchNext"
3. Add **Facebook Login** product
4. Go to **Settings** → **Basic**
5. Add **App Domains**: `watchnext.co.in`
6. Go to **Facebook Login** → **Settings**
7. Valid OAuth Redirect URIs:
   - `http://localhost:5173/auth/callback` (dev)
   - `https://watchnext-dev.auth.REGION.amazoncognito.com/oauth2/idpresponse` (dev)
   - `https://watchnext-test.auth.REGION.amazoncognito.com/oauth2/idpresponse` (test)
   - `https://watchnext-prod.auth.REGION.amazoncognito.com/oauth2/idpresponse` (prod)
8. Save **App ID** and **App Secret**

**Environment Variables:**
```bash
export FACEBOOK_APP_ID="your-facebook-app-id"
export FACEBOOK_APP_SECRET="your-facebook-app-secret"
```

---

### 3. Microsoft OAuth (Required for Social Login)

**Steps:**
1. Go to [Azure Portal](https://portal.azure.com/)
2. Navigate to **Azure Active Directory** → **App registrations**
3. Click **New registration**
4. Name: "WatchNext"
5. Supported account types: **Accounts in any organizational directory and personal Microsoft accounts**
6. Redirect URI (Web):
   - `http://localhost:5173/auth/callback` (dev)
   - `https://watchnext-dev.auth.REGION.amazoncognito.com/oauth2/idpresponse` (dev)
   - `https://watchnext-test.auth.REGION.amazoncognito.com/oauth2/idpresponse` (test)
   - `https://watchnext-prod.auth.REGION.amazoncognito.com/oauth2/idpresponse` (prod)
7. Go to **Certificates & secrets** → **New client secret**
8. Save **Application (client) ID** and **Client secret value**

**Environment Variables:**
```bash
export MICROSOFT_CLIENT_ID="your-microsoft-client-id"
export MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

---

### 4. Google AdSense (Optional - for Ads)

**Steps:**
1. Go to [Google AdSense](https://www.google.com/adsense/)
2. Sign up with your Google account
3. Add your site: `watchnext.co.in`
4. Wait for approval (1-2 weeks)
5. Once approved, go to **Ads** → **Overview**
6. Create ad units:
   - `recommendations-mid-1` (Horizontal banner)
   - `recommendations-mid-2` (Horizontal banner)
   - `search-top` (Horizontal banner)
7. Copy **Publisher ID** (ca-pub-XXXXXXXXXXXXXXXX)
8. Copy **Ad Slot IDs** for each unit

**Environment Variables:**
```bash
export VITE_ADSENSE_CLIENT_ID="ca-pub-XXXXXXXXXXXXXXXX"
```

**Note:** If not configured, placeholder ads will show in development.

---

### 5. Pinecone (Required for Vector Search)

**Steps:**
1. Go to [Pinecone](https://www.pinecone.io/)
2. Sign up for free account
3. Create a new project: "WatchNext"
4. Create indexes:
   - **Dev**: `watchnext-dev` (dimension: 384, metric: cosine)
   - **Test**: `watchnext-test` (dimension: 384, metric: cosine)
   - **Prod**: `watchnext-prod` (dimension: 384, metric: cosine)
5. Go to **API Keys** → Copy your API key
6. Note your **Environment** (e.g., `us-east1-gcp`)

**Environment Variables:**
```bash
export PINECONE_API_KEY="your-pinecone-api-key"
export PINECONE_ENVIRONMENT="us-east1-gcp"
export PINECONE_INDEX_DEV="watchnext-dev"
export PINECONE_INDEX_TEST="watchnext-test"
export PINECONE_INDEX_PROD="watchnext-prod"
```

---

### 6. Analytics (Existing Framework)

**Assumption:** You already have an analytics pipeline set up.

**Required:**
- Analytics API endpoint
- JWT credentials for authentication
- DynamoDB table with `proj_watchnext_web` project

**Environment Variables:**
```bash
export VITE_ANALYTICS_API_URL="https://your-analytics-api.com"
export VITE_ANALYTICS_PROJECT="proj_watchnext_web"
```

---

## Local Development Setup

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd watch-next
```

### 2. Install Dependencies
```bash
# Install all packages
pnpm install

# Verify installation
pnpm --version
```

### 3. Create Environment Files

**Frontend (.env in `packages/web-app/`):**
```env
# API
VITE_API_BASE=http://localhost:3000

# Cognito (will be populated after CDK deploy)
VITE_COGNITO_DOMAIN=watchnext-dev
VITE_COGNITO_CLIENT_ID=<from-cdk-output>
VITE_AWS_REGION=us-east-1

# AdSense (optional)
VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX

# Analytics (optional)
VITE_ANALYTICS_API_URL=https://your-analytics-api.com
VITE_ANALYTICS_PROJECT=proj_watchnext_web
```

**Backend (export in terminal before CDK deploy):**
```bash
# Google OAuth
export GOOGLE_CLIENT_ID="your-google-client-id"
export GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Facebook OAuth
export FACEBOOK_APP_ID="your-facebook-app-id"
export FACEBOOK_APP_SECRET="your-facebook-app-secret"

# Microsoft OAuth
export MICROSOFT_CLIENT_ID="your-microsoft-client-id"
export MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"

# Pinecone
export PINECONE_API_KEY="your-pinecone-api-key"
export PINECONE_ENVIRONMENT="us-east1-gcp"
```

### 4. Run Local Development Server
```bash
# Start frontend
cd packages/web-app
pnpm dev

# Open browser
# http://localhost:5173
```

---

## Infrastructure Deployment

### 1. Deploy Dev Environment

```bash
cd packages/infra

# Install dependencies
pnpm install

# Synthesize CloudFormation template (preview)
npx cdk synth -c stage=dev

# Deploy to AWS
npx cdk deploy -c stage=dev

# Note the outputs:
# - ApiEndpoint
# - UserPoolId
# - UserPoolClientId
# - CognitoDomain
# - DistributionDomainName
# - WebBucketName
```

**Expected Outputs:**
```
WatchNext-dev.ApiEndpoint = https://xxxxx.execute-api.us-east-1.amazonaws.com/
WatchNext-dev.UserPoolId = us-east-1_XXXXXXXXX
WatchNext-dev.UserPoolClientId = xxxxxxxxxxxxxxxxxxxxxxxxxx
WatchNext-dev.CognitoDomain = watchnext-dev
WatchNext-dev.DistributionDomainName = dxxxxxxxxxxxxx.cloudfront.net
WatchNext-dev.WebBucketName = watchnext-web-dev
```

### 2. Update Frontend Environment Variables

Update `packages/web-app/.env`:
```env
VITE_API_BASE=https://xxxxx.execute-api.us-east-1.amazonaws.com
VITE_COGNITO_DOMAIN=watchnext-dev
VITE_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_AWS_REGION=us-east-1
```

### 3. Deploy Test Environment

```bash
npx cdk deploy -c stage=test
```

### 4. Deploy Prod Environment

```bash
npx cdk deploy -c stage=prod
```

---

## Data Seeding

### 1. Seed Movies to DynamoDB

**Option A: Using AWS CLI**
```bash
# Navigate to data directory
cd data

# Seed movies to dev
aws dynamodb batch-write-item \
  --request-items file://movies-seed-batch.json \
  --region us-east-1

# Seed movies to test
aws dynamodb batch-write-item \
  --request-items file://movies-seed-batch.json \
  --region us-east-1 \
  --table-name watchnext-test

# Seed movies to prod
aws dynamodb batch-write-item \
  --request-items file://movies-seed-batch.json \
  --region us-east-1 \
  --table-name watchnext-prod
```

**Option B: Using Node.js Script**

Create `scripts/seed-movies.ts`:
```typescript
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, BatchWriteCommand } from '@aws-sdk/lib-dynamodb';
import { readFileSync } from 'fs';

const client = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);

const stage = process.argv[2] || 'dev';
const TABLE_NAME = `watchnext-${stage}`;

const movies = JSON.parse(readFileSync('./data/movies-seed.json', 'utf-8'));

async function seedMovies() {
  const batches = [];
  for (let i = 0; i < movies.length; i += 25) {
    batches.push(movies.slice(i, i + 25));
  }

  for (const batch of batches) {
    const items = batch.map((movie: any) => ({
      PutRequest: {
        Item: {
          PK: `MOVIE#${movie.id}`,
          SK: 'METADATA',
          ...movie,
        },
      },
    }));

    await docClient.send(new BatchWriteCommand({
      RequestItems: {
        [TABLE_NAME]: items,
      },
    }));

    console.log(`Seeded ${batch.length} movies to ${TABLE_NAME}`);
  }
}

seedMovies().then(() => console.log('Done!'));
```

Run:
```bash
npx ts-node scripts/seed-movies.ts dev
npx ts-node scripts/seed-movies.ts test
npx ts-node scripts/seed-movies.ts prod
```

### 2. Generate and Upload Embeddings to Pinecone

Create `scripts/generate-embeddings.ts`:
```typescript
import { PineconeClient } from '@pinecone-database/pinecone';
import { pipeline } from '@xenova/transformers';
import { readFileSync } from 'fs';

const stage = process.argv[2] || 'dev';
const movies = JSON.parse(readFileSync('./data/movies-seed.json', 'utf-8'));

async function generateEmbeddings() {
  // Initialize Pinecone
  const pinecone = new PineconeClient();
  await pinecone.init({
    apiKey: process.env.PINECONE_API_KEY!,
    environment: process.env.PINECONE_ENVIRONMENT!,
  });

  const indexName = `watchnext-${stage}`;
  const index = pinecone.Index(indexName);

  // Load embedding model
  const embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');

  for (const movie of movies) {
    // Create text representation
    const text = `${movie.title} ${movie.genres.join(' ')} ${movie.tags.join(' ')} ${movie.shortDescription}`;
    
    // Generate embedding
    const output = await embedder(text, { pooling: 'mean', normalize: true });
    const embedding = Array.from(output.data);

    // Upload to Pinecone
    await index.upsert({
      upsertRequest: {
        vectors: [{
          id: movie.id,
          values: embedding,
          metadata: {
            title: movie.title,
            language: movie.language,
            genres: movie.genres,
            year: movie.year,
          },
        }],
      },
    });

    console.log(`Uploaded embedding for ${movie.title}`);
  }
}

generateEmbeddings().then(() => console.log('Done!'));
```

Run:
```bash
npx ts-node scripts/generate-embeddings.ts dev
npx ts-node scripts/generate-embeddings.ts test
npx ts-node scripts/generate-embeddings.ts prod
```

---

## Frontend Deployment

### 1. Build Frontend
```bash
cd packages/web-app

# Build for production
pnpm build

# Output will be in dist/
```

### 2. Upload to S3

**Dev:**
```bash
aws s3 sync dist/ s3://watchnext-web-dev/ --delete
aws cloudfront create-invalidation \
  --distribution-id <DEV_DISTRIBUTION_ID> \
  --paths "/*"
```

**Test:**
```bash
aws s3 sync dist/ s3://watchnext-web-test/ --delete
aws cloudfront create-invalidation \
  --distribution-id <TEST_DISTRIBUTION_ID> \
  --paths "/*"
```

**Prod:**
```bash
aws s3 sync dist/ s3://watchnext-web-prod/ --delete
aws cloudfront create-invalidation \
  --distribution-id <PROD_DISTRIBUTION_ID> \
  --paths "/*"
```

### 3. Verify Deployment

Visit:
- **Dev**: `https://<dev-cloudfront-domain>.cloudfront.net`
- **Test**: `https://<test-cloudfront-domain>.cloudfront.net`
- **Prod**: `https://watchnext.co.in` (after DNS setup)

---

## Environment Variables

### Complete List

**Frontend (`packages/web-app/.env`):**
```env
# API
VITE_API_BASE=https://xxxxx.execute-api.us-east-1.amazonaws.com

# Cognito
VITE_COGNITO_DOMAIN=watchnext-dev
VITE_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_AWS_REGION=us-east-1

# AdSense (optional)
VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX

# Analytics (optional)
VITE_ANALYTICS_API_URL=https://your-analytics-api.com
VITE_ANALYTICS_PROJECT=proj_watchnext_web
```

**Backend (export before CDK deploy):**
```bash
# Google OAuth
export GOOGLE_CLIENT_ID="your-google-client-id"
export GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Facebook OAuth
export FACEBOOK_APP_ID="your-facebook-app-id"
export FACEBOOK_APP_SECRET="your-facebook-app-secret"

# Microsoft OAuth
export MICROSOFT_CLIENT_ID="your-microsoft-client-id"
export MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"

# Pinecone
export PINECONE_API_KEY="your-pinecone-api-key"
export PINECONE_ENVIRONMENT="us-east1-gcp"
```

---

## Testing

### 1. Local Testing
```bash
# Run frontend
cd packages/web-app
pnpm dev

# Test pages:
# - http://localhost:5173/ (Landing)
# - http://localhost:5173/for-you (For Users)
# - http://localhost:5173/for-otts (For OTTs)
# - http://localhost:5173/onboarding (Quiz)
# - http://localhost:5173/swipe (Swipe Feed)
# - http://localhost:5173/recommendations (Picks)
# - http://localhost:5173/search (Search)
```

### 2. Test Social Login
1. Click "Login" in navbar
2. Click "Continue with Google/Facebook/Microsoft"
3. Authenticate with provider
4. Should redirect to `/onboarding`
5. Complete quiz
6. Should redirect to `/swipe`

### 3. Test Swipe Feed
1. Navigate to `/swipe`
2. Swipe cards left/right/up/down
3. Check DynamoDB for swipe records:
```bash
aws dynamodb query \
  --table-name watchnext-dev \
  --key-condition-expression "PK = :pk" \
  --expression-attribute-values '{":pk":{"S":"USER#<userId>"}}' \
  --region us-east-1
```

### 4. Test Search
1. Navigate to `/search`
2. Type in search bar
3. Apply filters (language, genre, OTT)
4. Verify results update in real-time

---

## Troubleshooting

### Issue: CDK Deploy Fails

**Error:** `SSM parameter not found`
```bash
# Solution: Bootstrap CDK
cdk bootstrap aws://ACCOUNT-ID/REGION
```

**Error:** `Docker ENOENT`
```bash
# Solution: Add to CDK stack
bundling: { forceDockerBundling: false }
```

### Issue: Social Login Fails

**Error:** `redirect_uri_mismatch`
```bash
# Solution: Add correct redirect URIs to OAuth providers
# Format: https://watchnext-{stage}.auth.{region}.amazoncognito.com/oauth2/idpresponse
```

### Issue: Movies Not Loading

**Check:**
1. DynamoDB has movies seeded
2. API Gateway endpoint is correct in `.env`
3. Lambda has permissions to read DynamoDB

```bash
# Test API directly
curl https://xxxxx.execute-api.us-east-1.amazonaws.com/feed
```

### Issue: Ads Not Showing

**Check:**
1. `VITE_ADSENSE_CLIENT_ID` is set in `.env`
2. AdSense account is approved
3. Ad units are created

**Expected:** If not configured, placeholder ads will show.

### Issue: Pinecone Connection Fails

**Check:**
1. API key is correct
2. Environment is correct (e.g., `us-east1-gcp`)
3. Index exists with correct name

```bash
# Test Pinecone connection
curl -X GET "https://controller.{environment}.pinecone.io/databases" \
  -H "Api-Key: {api-key}"
```

---

## Cost Estimates

### Dev Environment
- **DynamoDB**: $0 (free tier)
- **Lambda**: $0 (free tier)
- **S3**: $0.023/GB
- **CloudFront**: $0.085/GB
- **Cognito**: $0 (free tier for 50k MAU)
- **Pinecone**: $0 (free tier)
- **Total**: ~$5-10/month

### Prod Environment (1000 users)
- **DynamoDB**: ~$5/month
- **Lambda**: ~$10/month
- **S3**: ~$2/month
- **CloudFront**: ~$15/month
- **Cognito**: $0 (under 50k MAU)
- **Pinecone**: $0 (free tier)
- **AdSense Revenue**: ~$50-100/month
- **Net Cost**: -$18 to -$68/month (profitable!)

---

## Next Steps

1. **Custom Domain**: Set up Route 53 for `watchnext.co.in`
2. **SSL Certificate**: Request ACM certificate for HTTPS
3. **CI/CD**: Set up GitHub Actions for automated deployments
4. **Monitoring**: Add CloudWatch dashboards and alarms
5. **Backup**: Enable DynamoDB point-in-time recovery for prod
6. **Scale**: Add more movies to catalog (500-1000+)
7. **Premium**: Implement Stripe for ₹49/month subscriptions

---

## Support

For issues or questions:
- Check [Troubleshooting](#troubleshooting) section
- Review CDK outputs for correct values
- Verify all environment variables are set
- Test each component independently

---

**Setup Complete! 🚀**

Your WatchNext platform is now ready for users!
