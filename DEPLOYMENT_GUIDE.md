# WatchNext - Deployment Guide

## Prerequisites

- Node.js 18+
- pnpm installed (`npm install -g pnpm`)
- AWS CLI configured with credentials
- AWS CDK CLI installed (`npm install -g aws-cdk`)

---

## Step 1: Install Dependencies

```bash
# From project root
pnpm install
```

This installs all dependencies for all packages in the monorepo.

---

## Step 2: Bootstrap CDK (First Time Only)

```bash
cd packages/infra
npx cdk bootstrap
```

This sets up the CDK toolkit stack in your AWS account.

---

## Step 3: Deploy Infrastructure (Dev)

```bash
# From packages/infra
pnpm deploy:dev
```

This deploys:
- S3 bucket for web app
- CloudFront distribution
- DynamoDB table (single-table design)
- Cognito User Pool
- API Gateway
- Lambda functions (signup, login, waitlist, partnership)
- SNS topics

**Expected outputs:**
- `WebBucketName`: S3 bucket name
- `DistributionDomainName`: CloudFront URL
- `DistributionId`: CloudFront distribution ID
- `TableName`: DynamoDB table name
- `UserPoolId`: Cognito User Pool ID
- `UserPoolClientId`: Cognito Client ID
- `ApiEndpoint`: API Gateway URL

---

## Step 4: Configure Frontend Environment

Copy the API Gateway URL from CDK outputs and update `.env.local`:

```bash
# packages/web-app/.env.local
VITE_API_BASE=https://your-api-id.execute-api.region.amazonaws.com/prod
VITE_ANALYTICS_API=https://apis.betafactory.info/analytics/batch
VITE_PROJECT_ID=proj_watchnext_web
VITE_ENV=development
```

---

## Step 5: Build Frontend

```bash
cd packages/web-app
pnpm build
```

This creates a production build in `packages/web-app/dist/`.

---

## Step 6: Deploy Frontend to S3

```bash
# From packages/web-app
aws s3 sync dist/ s3://watchnext-web-dev/ --delete
```

Replace `watchnext-web-dev` with your actual bucket name from CDK outputs.

---

## Step 7: Invalidate CloudFront Cache

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

Replace `YOUR_DISTRIBUTION_ID` with the value from CDK outputs.

---

## Step 8: Test the Application

1. Open the CloudFront URL in your browser
2. Navigate to landing page
3. Click "Join Early Access"
4. Fill out signup form
5. Verify submission success
6. Check DynamoDB table for waitlist entry

---

## Deployment Environments

### Dev
```bash
pnpm deploy:dev
```

### Staging
```bash
pnpm deploy:staging
```

### Production
```bash
pnpm deploy:prod
```

---

## Troubleshooting

### Lambda bundling fails
Ensure `esbuild` is installed in `packages/infra`:
```bash
cd packages/infra
pnpm add -D esbuild
```

### API Gateway CORS errors
Check that API Gateway has CORS enabled for all origins in development.

### DynamoDB access denied
Verify Lambda execution roles have write permissions to DynamoDB table.

### Cognito signup fails
Check User Pool password policy matches frontend validation.

---

## Monitoring

- **CloudWatch Logs**: Lambda function logs
- **DynamoDB Console**: Verify waitlist/partnership entries
- **Cognito Console**: Check user signups
- **CloudFront Metrics**: Monitor traffic and cache hit rates

---

## Cleanup

To delete all resources:

```bash
cd packages/infra
npx cdk destroy -c stage=dev
```

**Warning:** This deletes all data. Use with caution.
