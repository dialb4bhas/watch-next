# Analytics Setup Guide

## Step 1: Add Project to Analytics DynamoDB

Run this AWS CLI command to add WatchNext to your analytics system:

```bash
aws dynamodb put-item \
  --table-name analytics-projects-prod \
  --item '{
    "project_id": {"S": "proj_watchnext_web"},
    "api_key": {"S": "ak_live_watchnext_YOUR_RANDOM_32_CHARS"},
    "secret_key": {"S": "sk_live_watchnext_YOUR_RANDOM_32_CHARS"},
    "allowed_origins": {"L": [
      {"S": "https://watchnext.co.in"},
      {"S": "https://dev.watchnext.co.in"},
      {"S": "https://staging.watchnext.co.in"},
      {"S": "http://localhost:3000"}
    ]},
    "created_at": {"S": "2025-01-15T00:00:00Z"},
    "rate_limit": {"N": "100000"}
  }'
```

## Step 2: Generate API Keys

Generate random keys:

```bash
# API Key (32 chars)
openssl rand -hex 16

# Secret Key (32 chars)
openssl rand -hex 16
```

Format:
- API Key: `ak_live_watchnext_[32_hex_chars]`
- Secret Key: `sk_live_watchnext_[32_hex_chars]`

## Step 3: Configure Environment

Create `packages/web-app/.env.local`:

```bash
VITE_ANALYTICS_PROJECT_ID=proj_watchnext_web
VITE_ANALYTICS_API_KEY=ak_live_watchnext_...
VITE_ANALYTICS_AUTH_ENDPOINT=https://YOUR_API_GATEWAY_URL/auth/token
VITE_ANALYTICS_INGEST_ENDPOINT=https://YOUR_API_GATEWAY_URL/v1/event
VITE_ANALYTICS_ENABLED=true
```

Replace `YOUR_API_GATEWAY_URL` with your analytics API Gateway URL.

## Step 4: Test Integration

```bash
cd packages/web-app
pnpm dev
```

Open browser console and check for:
- No analytics errors
- Events being queued
- JWT token retrieved successfully

## Step 5: Verify in Athena

After generating some events, query Athena:

```sql
SELECT * 
FROM analytics_prod.events 
WHERE project_id = 'proj_watchnext_web'
ORDER BY timestamp DESC
LIMIT 10;
```

## Troubleshooting

### "Analytics not initialized" error
- Ensure `.env.local` exists with correct values
- Check that `VITE_ANALYTICS_ENABLED=true`

### "Failed to get analytics token" error
- Verify API key is correct
- Check `allowed_origins` includes your domain
- Ensure analytics API is deployed

### Events not appearing in Athena
- Wait 10 seconds for auto-flush
- Check CloudWatch logs for ingest Lambda
- Verify Glue crawler has run

## Manual Testing

```typescript
import { track } from '@watchnext/shared';

// Test event
track('landing_page_view', { test: true });

// Check browser console for:
// - Event added to queue
// - Flush triggered
// - HTTP 200 response
```
