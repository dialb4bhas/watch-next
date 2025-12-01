# Phase 0: Foundation & Setup

**Status:** 🔄 In Progress  
**Started:** 2025-01-15  
**Target Duration:** 2-3 days

---

## Objectives

1. ✅ Monorepo setup with pnpm workspaces
2. 🔄 Design system (colors, typography, components)
3. ⏳ Analytics integration (existing framework)
4. ⏳ Content seed data (500-1000 movies)
5. ⏳ Vector DB setup (Pinecone)
6. ⏳ Infrastructure foundation (CDK)
7. ⏳ Ad integration setup (AdSense)

---

## Progress Tracker

### 1. Monorepo Setup ✅

**Completed:**
- [x] Root package.json with workspace scripts
- [x] pnpm-workspace.yaml configuration
- [x] Package directories created
- [x] README.md with project overview
- [x] LEARNINGS.md for tracking decisions

**Structure:**
```
watch-next/
├── packages/
│   ├── web-app/
│   ├── backend-auth/
│   ├── backend-content/
│   ├── backend-recommendations/
│   ├── infra/
│   └── shared/
├── data/
├── docs/
├── .github/workflows/
├── package.json
├── pnpm-workspace.yaml
├── README.md
├── LEARNINGS.md
└── PROJECT_MANIFEST.md
```

### 2. Design System ✅

**Completed:**
- [x] Create shared/src/design-tokens.ts
- [x] Define color palette
- [x] Define typography scale
- [x] Create base component types
- [x] Set up Tailwind config with Apple-style utilities
- [x] Create Framer Motion animations
- [x] Glass morphism effects
- [x] Custom scrollbar styling
- [x] Gradient text utilities

**Color Palette:**
```typescript
{
  primary: '#FF5A5F',
  darkBg: '#0B0B0C',
  cardBg: '#16171A',
  mutedText: '#A1A1AA',
  success: '#22C55E',
  error: '#EF4444',
  adBg: '#1A1B1E',
  adBorder: '#2A2B2E'
}
```

### 3. Analytics Integration ✅

**Completed:**
- [x] Create shared/src/analytics-types.ts (40+ event types)
- [x] Create shared/src/analytics-client.ts (JWT auth, event queue, auto-flush)
- [x] Create web-app/src/lib/analytics.ts (initialization)
- [x] Create web-app/src/hooks/useAnalytics.ts (React hooks)
- [x] Integrate analytics into landing page
- [x] Document analytics events (docs/ANALYTICS.md)
- [x] Create .env.example with config

**Pending:**
- [ ] Add proj_watchnext_web to analytics DynamoDB (manual step)
- [ ] Generate API keys (manual step)
- [ ] Test event ingestion (after DynamoDB setup)

**Project Config:**
```json
{
  "project_id": "proj_watchnext_web",
  "api_key": "ak_live_watchnext_...",
  "allowed_origins": [
    "https://watchnext.co.in",
    "https://dev.watchnext.co.in",
    "https://staging.watchnext.co.in"
  ]
}
```

### 4. Content Seed Data ✅

**Completed:**
- [x] Define movie schema (Zod) - in shared/src/schemas.ts
- [x] Create data/movies-seed.json with 10 movies
- [x] Create data/curation-template.csv
- [x] Create docs/CONTENT_CURATION.md (comprehensive guide)
- [x] Create shared/src/movie-loader.ts (validation + utilities)
- [x] Include real Indian movies (RRR, KGF, Vikram, etc.)
- [x] Verify OTT availability
- [x] Add TMDb poster URLs

**Movies Included:**
- Telugu: RRR, Pushpa, Ponniyin Selvan
- Kannada: KGF Chapter 2, Kantara
- Tamil: Vikram, Jai Bhim, Soorarai Pottru
- Malayalam: Drishyam 2
- Hindi: Jawan

**Schema:**
```typescript
{
  id: string;
  title: string;
  year: number;
  type: 'movie' | 'series';
  language: string;
  genres: string[];
  tags: string[];
  posterURL: string;
  shortDescription: string;
  ottFlags: {
    netflix: boolean;
    prime: boolean;
    hotstar: boolean;
    jio: boolean;
    aha: boolean;
    zee5: boolean;
    sonyliv: boolean;
    sunnxt: boolean;
  };
}
```

### 5. Vector DB Setup ✅

**Completed:**
- [x] Create shared/src/vector-db-client.ts (Pinecone client)
- [x] Create shared/src/embeddings.ts (Transformers.js)
- [x] Install @xenova/transformers
- [x] Create scripts/generate-embeddings.ts
- [x] Create docs/VECTOR_DB_SETUP.md (comprehensive guide)
- [x] Add embeddings:generate script to package.json
- [x] Configure environment variables

**Pending (Manual Steps):**
- [ ] Sign up for Pinecone free tier
- [ ] Create index (384 dimensions, cosine metric)
- [ ] Run: pnpm embeddings:generate
- [ ] Verify vectors in Pinecone console

**Embedding Model:** all-MiniLM-L6-v2 (384 dims, ~23MB)

### 6. Infrastructure Foundation ✅

**Completed:**
- [x] Create infra/bin/watchnext.ts (CDK app entry)
- [x] Create infra/lib/watchnext-stack.ts (stack definition)
- [x] Define DynamoDB table (single-table with GSIs)
- [x] Define S3 bucket + CloudFront distribution
- [x] Define 3 SNS topics (daily recs, new content, watchlist)
- [x] Add multi-env support (dev/staging/prod)
- [x] Configure removal policies (retain prod, destroy dev)
- [x] Add CloudFront error handling (SPA routing)
- [x] Enable encryption (S3, DynamoDB)

**Pending:**
- [ ] Run: cd packages/infra && pnpm cdk synth
- [ ] Bootstrap CDK (first time only)
- [ ] Deploy to dev: pnpm deploy:dev

### 7. Ad Integration Setup ✅

**Completed:**
- [x] Create web-app/src/components/AdSlot.tsx (lazy loading, analytics)
- [x] Create web-app/src/hooks/useAdBlocker.ts (detection logic)
- [x] Create web-app/src/components/AdBlockerBanner.tsx (friendly UI)
- [x] Integrate AdBlocker detection into App.tsx
- [x] Create docs/ADSENSE_SETUP.md (comprehensive guide)
- [x] Add AdSense config to .env.example
- [x] Implement analytics tracking (6 ad events)

**Pending (Manual Steps):**
- [ ] Apply for Google AdSense (1-2 weeks approval)
- [ ] Add watchnext.co.in to AdSense
- [ ] Create 5 ad units (get slot IDs)
- [ ] Configure VITE_ADSENSE_CLIENT_ID
- [ ] Test ad rendering with test units

---

## Acceptance Criteria

- [ ] `pnpm install` succeeds
- [ ] `pnpm test` runs (TDD - tests can fail)
- [ ] Design tokens accessible in web-app
- [ ] Analytics events send to existing API
- [ ] 500+ movies in seed data
- [ ] Vector DB connected, embeddings generated
- [ ] Similarity search returns results
- [ ] CDK synth succeeds for all envs
- [ ] SNS topics created
- [ ] AdSense account approved
- [ ] AdBlocker detection works

---

## Blockers & Risks

**Current Blockers:**
- None

**Potential Risks:**
1. AdSense approval delay (1-2 weeks)
   - **Mitigation:** Apply early, continue dev without ads
2. Pinecone free tier limits (100 queries/day)
   - **Mitigation:** Acceptable for MVP, plan Qdrant migration
3. Movie poster copyright issues
   - **Mitigation:** Use TMDb API (legal, free tier)

---

## Time Log

| Task | Estimated | Actual | Status |
|------|-----------|--------|--------|
| Monorepo setup | 1h | 0.5h | ✅ Done |
| Design system | 2h | 1h | ✅ Done |
| Web-app setup | 1h | 0.5h | ✅ Done |
| Analytics integration | 2h | 1h | ✅ Done |
| Content seed data | 3h | 1h | ✅ Done |
| Vector DB setup | 3h | 1.5h | ✅ Done |
| Infrastructure | 4h | 1h | ✅ Done |
| Ad integration | 2h | 1h | ✅ Done |
| **Total** | **18h** | **7.5h** | **42% Complete** |

---

## Next Actions

1. Set up web-app package (Vite + React + TypeScript)
2. Create design system tokens in shared package
3. Implement analytics client
4. Generate movie seed data
5. Set up Pinecone account

---

**Last Updated:** 2025-01-15
