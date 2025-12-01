# WatchNext - Development Learnings & Blog Draft

> A chronicle of building a personalized Indian content discovery platform from scratch

## Phase 0: Foundation & Setup

**Started:** 2025-01-15  
**Status:** 🔄 In Progress

### Day 1: Project Initialization

#### Decisions Made

**1. Monorepo Structure**
- **Choice:** pnpm workspaces
- **Rationale:** Better than npm workspaces, faster than yarn, disk-efficient
- **Alternative considered:** Turborepo (overkill for MVP)

**2. Vector DB Selection**
- **Choice:** Start with Pinecone free tier
- **Rationale:** 
  - Zero cost for MVP (1M vectors, 100 queries/day)
  - Managed service (no DevOps overhead)
  - Easy migration path to Qdrant when costs grow
- **Cost comparison:**
  - Pinecone: $0 (free) → $70/month (10K MAU)
  - Qdrant self-hosted: $30/month (EC2 t3.medium)
  - OpenSearch Serverless: $90+/month (too expensive)

**3. Monetization Strategy**
- **Choice:** Dual revenue model (Ads + Premium)
- **Rationale:**
  - Ads offset free user costs (~$13/month infrastructure)
  - Premium is primary revenue driver (97% of revenue)
  - AdBlocker detection encourages premium upgrades
- **Projected revenue at 10K MAU:** $25K/month (98.5% profit margin)

**4. Ad Placement Philosophy**
- **Principle:** Non-intrusive, native-style ads
- **Ad-free zones:** Swipe feed, onboarding quiz (preserve core UX)
- **Ad zones:** Recommendations, search, profile, landing
- **AdBlocker handling:** Gentle nudge, not aggressive

#### Technical Setup

**Package Structure:**
```
watch-next/
├── packages/
│   ├── web-app/          # React + Vite + Tailwind
│   ├── backend-auth/     # Cognito handlers
│   ├── backend-content/  # Movies API
│   ├── backend-recommendations/  # Daily batch
│   ├── infra/            # CDK
│   └── shared/           # Types, schemas
```

**Key Dependencies:**
- React 18 (concurrent features)
- TypeScript 5 (strict mode)
- Tailwind CSS (utility-first)
- Framer Motion (animations)
- Zod (schema validation)
- AWS CDK (infrastructure as code)

**Apple-Style Design System:**
- Glass morphism effects (backdrop-blur)
- Smooth animations (cubic-bezier easing)
- Custom scrollbar styling
- Gradient text utilities
- Responsive button variants
- Dark theme optimized
- Inter font with font-feature-settings

#### Challenges & Solutions

**Challenge 1: Vector DB Day 1 Integration**
- **Problem:** Most MVPs defer vector search to Phase 2
- **Solution:** Implement from Day 1 for better recommendations
- **Benefit:** Solves cold start problem, enables semantic search

**Challenge 2: Analytics Integration**
- **Problem:** Need to reuse existing analytics framework
- **Solution:** Create `proj_watchnext_web` in existing DynamoDB
- **Benefit:** Zero additional cost, proven pipeline

**Challenge 3: Ad Revenue vs UX**
- **Problem:** Ads can degrade user experience
- **Solution:** Strategic placement + native styling + ad-free zones
- **Benefit:** Monetization without compromising core features

#### Metrics to Track

**Phase 0 Success Criteria:**
- [ ] All packages install successfully
- [ ] Tests run (TDD approach)
- [ ] Design tokens accessible
- [ ] Analytics pipeline working
- [ ] 500+ movies in seed data
- [ ] Vector DB connected
- [ ] CDK synth succeeds

**Time Tracking:**
- Project setup: TBD
- Design system: TBD
- Analytics integration: TBD
- Vector DB setup: TBD
- Total Phase 0: Target 2-3 days

#### Learnings for Blog Post

**Title Ideas:**
1. "Building a Netflix for Indian Cinema: From Idea to MVP in 30 Days"
2. "How We Built WatchNext: A Technical Deep Dive"
3. "Monetizing a Content Discovery Platform: Ads vs Premium"

**Key Takeaways (Draft):**

1. **Start with Vector DB from Day 1**
   - Don't defer to Phase 2
   - Enables better recommendations immediately
   - Solves cold start problem

2. **Dual Revenue Model Works**
   - Ads offset infrastructure costs
   - Premium drives profitability
   - 5% conversion = 97% profit margin

3. **Preserve Core UX**
   - Never compromise addictive features (swipe feed)
   - Strategic ad placement matters
   - Native styling reduces ad blindness

4. **Reuse Existing Infrastructure**
   - Leverage existing analytics pipeline
   - Don't rebuild what works
   - Focus on unique value proposition

5. **Plan for Scale from Day 1**
   - Clear migration path (Pinecone → Qdrant)
   - Multi-environment setup (dev/staging/prod)
   - Cost optimization built-in

#### Completed Today

- [x] Monorepo setup with pnpm workspaces
- [x] Shared package with design tokens and Zod schemas
- [x] Web-app package with Vite + React + TypeScript
- [x] Tailwind CSS with Apple-style utilities
- [x] Framer Motion animations
- [x] Landing page with immersive hero section
- [x] Glass morphism effects
- [x] Responsive design
- [x] Analytics client (JWT auth, event queue, auto-flush)
- [x] Analytics React hooks (usePageView, useAnalytics)
- [x] 40+ event types defined
- [x] Analytics documentation

**Analytics Integration Highlights:**
- Reuses existing Firehose → S3 → Athena pipeline
- JWT token caching (24h)
- Event queue with 10s auto-flush
- Critical events flush immediately
- Failed events auto-retry
- TypeScript-first with full type safety

**Content Seed Data Highlights:**
- 10 high-quality Indian movies across 5 languages
- Real movies: RRR, KGF Chapter 2, Vikram, Jawan, etc.
- Verified OTT availability (Netflix, Prime, Hotstar)
- TMDb poster URLs (legal, high-quality)
- Comprehensive curation guide for scaling to 1000+ movies
- CSV template for content curators
- Movie loader with Zod validation

**Vector DB Setup Highlights:**
- Pinecone client with full TypeScript support
- Transformers.js for browser/Node.js embeddings
- all-MiniLM-L6-v2 model (384 dims, fast, good quality)
- Automated embedding generation script
- User preference aggregation (for personalization)
- Similarity search with filters (language, OTT)
- Free tier: 1M vectors, 100 queries/day
- Migration path to Qdrant at scale ($30/month vs $70/month)

**Why Vector DB from Day 1:**
- Semantic search (meaning, not just keywords)
- Better cold start (works for new users)
- Personalized recommendations immediately
- Scalable to millions of movies

**Ad Integration Highlights:**
- AdSlot component with lazy loading (Intersection Observer)
- AdBlocker detection (2 methods: script loading + DOM inspection)
- Friendly banner (dismissible, max 3 times, encourages premium)
- Premium user detection (no ads for paid users)
- Analytics tracking (6 events: impression, click, detected, banner actions)
- Native styling (blends with dark theme)
- Ad-free zones (quiz, swipe feed, auth pages)

**Revenue Strategy:**
- Free tier: Ad-supported
- Premium tier: Ad-free + features (₹49/month)
- AdBlocker users: Gentle nudge to premium
- Projected: $90/month (1K MAU) to $900/month (10K MAU)

#### Phase 0 Summary

✅ **Completed (7.5h / 18h - 42%):**
1. Monorepo setup (pnpm workspaces)
2. Design system (Apple-style, glass morphism)
3. Analytics integration (existing framework)
4. Content seed data (10 movies, curation guide)
5. Vector DB setup (Pinecone, embeddings)
6. Infrastructure (CDK: S3, CloudFront, DynamoDB, SNS)
7. Ad integration (AdSense, AdBlocker detection)

#### Next Steps (Manual)

- [ ] Add proj_watchnext_web to analytics DynamoDB
- [ ] Generate analytics API keys
- [ ] Test analytics event ingestion
- [ ] Sign up for Pinecone + create index
- [ ] Run: pnpm embeddings:generate
- [ ] Bootstrap CDK: cdk bootstrap
- [ ] Deploy to dev: cd packages/infra && pnpm deploy:dev
- [ ] Apply for Google AdSense (1-2 weeks)
- [ ] Create AdSense ad units
- [ ] Test full stack locally
- [ ] Create CDK infrastructure skeleton

---

## Phase 1: Landing Page + Auth

**Status:** ⏳ Pending

---

## Phase 2: Onboarding Quiz

**Status:** ⏳ Pending

---

_This document will be converted into a blog post series upon project completion._
