# WatchNext - Project Manifest

> **Last Updated:** 2025-01-15  
> **Current Phase:** Phase 0 - Foundation  
> **Domain:** watchnext.co.in  
> **Hosting:** React (S3 + CloudFront)

---

## Project Overview

**WatchNext** is a personalized Indian content discovery platform that helps users find movies and shows across Tamil, Telugu, Malayalam, Kannada, and Hindi content through an addictive swipe interface and AI-powered recommendations.

**Tagline:** Swipe, teach your taste, and get daily picks across Indian OTTs — curated & personalized like a friend.

**Key Features:**
- Cinematic onboarding quiz (skippable, repeatable)
- Tinder-like swipe feed to learn user taste
- Netflix-style recommendation belts (fully personalized)
- OTT availability tracking (Netflix, Prime, Hotstar, Jio, Aha, Zee5, SonyLiv, SunNXT)
- Search and discovery across Indian OTTs
- Daily personalized recommendations
- Ad-supported free tier (Google AdSense)
- Premium features (₹49/month): Ad-free, LLM explanations, character chat, early access

---

## Architecture

```
Client (React) → CloudFront → S3 (Static Hosting)
                ↓
Client → API Gateway → Auth Lambda (Cognito)
                    ↓
Client → API Gateway → Content Lambda → DynamoDB (Movies, User Profiles, Swipes)
                    ↓                              ↓
Client → Analytics API (existing) → Firehose → S3 → Athena
                    ↓                              ↓
Batch Jobs → Lambda (Daily Recommendations) → DynamoDB + Vector DB
                    ↓                              ↓
Vector Search → Pinecone/Qdrant/Weaviate (Day 1) or OpenSearch (later)
                    ↓
Push Notifications → SNS → Mobile/Web Push
```

**Tech Stack:**
- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Node.js 18+, TypeScript, AWS Lambda
- **Infrastructure**: AWS CDK (TypeScript)
- **Database**: DynamoDB (single-table design)
- **Vector DB**: Pinecone (free tier) or Qdrant (self-hosted) or Weaviate Cloud (Day 1)
- **Auth**: AWS Cognito (Google, FB, Microsoft)
- **Analytics**: Existing analytics framework (Firehose → S3 → Athena)
- **Hosting**: S3 + CloudFront
- **Notifications**: AWS SNS (push notifications)
- **Monetization**: Google AdSense (free users), Premium subscriptions (₹49/month)
- **AI/ML**: AWS Bedrock (Phase 3)

---

## Project Structure

```
watch-next/
├── packages/
│   ├── web-app/                    # React application
│   │   ├── src/
│   │   │   ├── components/         # Reusable UI components
│   │   │   ├── pages/              # Page components
│   │   │   ├── hooks/              # Custom React hooks
│   │   │   ├── lib/                # Utilities, API clients
│   │   │   ├── styles/             # Tailwind config, global styles
│   │   │   └── types/              # TypeScript types
│   │   ├── public/                 # Static assets
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   ├── backend-auth/               # Cognito auth handlers
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── backend-content/            # Movies, swipes, recommendations
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── backend-recommendations/    # Daily batch job
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── infra/                      # CDK infrastructure
│   │   ├── bin/
│   │   ├── lib/
│   │   ├── cdk.json
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── shared/                     # Shared types, schemas, utilities
│       ├── src/
│       ├── package.json
│       └── tsconfig.json
├── data/
│   ├── movies-seed.json            # Initial 500-1000 movies
│   └── curation-template.csv       # Template for curators
├── docs/
│   ├── API.md                      # API documentation
│   ├── ANALYTICS.md                # Analytics events schema
│   └── CONTENT_CURATION.md         # Curator guidelines
├── .github/
│   └── workflows/
│       ├── web-app-deploy.yml      # Deploy React app to S3
│       ├── backend-deploy.yml      # Deploy Lambda functions
│       └── ci.yml                  # Tests and linting
├── PROJECT_MANIFEST.md             # This file
├── PHASE_0_FOUNDATION.md
├── PHASE_1_LANDING_AUTH.md
├── PHASE_2_ONBOARDING_QUIZ.md
├── PHASE_3_SWIPE_FEED.md
├── PHASE_4_RECOMMENDATIONS.md
├── PHASE_5_SEARCH_DISCOVERY.md
├── ROLLOUT_PLAN.md
├── package.json                    # Root package.json
└── pnpm-workspace.yaml
```

---

## Phase Breakdown

| Phase | Description | Duration | Status |
|-------|-------------|----------|--------|
| Phase 0 | Foundation & Setup | 2-3 days | 🔄 Planning |
| Phase 1 | Landing Page + Auth | 3-4 days | ⏳ Pending |
| Phase 2 | Onboarding Quiz | 3-4 days | ⏳ Pending |
| Phase 3 | Swipe Feed | 4-5 days | ⏳ Pending |
| Phase 4 | Recommendations Page | 3-4 days | ⏳ Pending |
| Phase 5 | Search & Discovery | 3-4 days | ⏳ Pending |
| Phase 6 | Profile & Settings | 2-3 days | ⏳ Pending |
| Phase 7 | Premium Features | 5-7 days | ⏳ Pending |
| **TOTAL** | **MVP Launch** | **25-34 days** | |

---

## Phase 0: Foundation & Setup

**Goal:** Project scaffolding, design system, analytics integration, content seed data, vector DB setup

### Deliverables
1. **Monorepo Setup**
   - pnpm workspace configuration
   - Root package.json with scripts
   - TypeScript configurations
   - ESLint + Prettier setup

2. **Design System**
   - Color palette tokens
   - Typography system (Inter font)
   - Component library foundation (Button, Card, Modal, Chip)
   - Animation utilities (Framer Motion setup)

3. **Analytics Integration**
   - Create `proj_watchnext_web` in existing analytics DynamoDB
   - Client-side tracking script
   - Event schema definition
   - Test analytics pipeline

4. **Content Seed Data**
   - 500-1000 movies JSON file
   - Schema: id, title, year, type, language, genres, tags, posterURL, shortDescription, ottFlags
   - Sample data for development

5. **Vector DB Setup (Day 1)**
   - Choose vector DB: Pinecone (free tier) or Qdrant (self-hosted) or Weaviate Cloud
   - Generate embeddings for movie metadata (title, genres, tags, description)
   - Store embeddings in vector DB
   - Sync user preferences (watchlist, favorites, swipes) to vector space
   - Test similarity search

6. **Infrastructure Foundation**
   - CDK app skeleton
   - Multi-environment support (dev, staging, prod)
   - S3 + CloudFront setup for React app
   - DynamoDB table design (single-table)
   - SNS topics for push notifications

7. **Ad Integration Setup**
   - Google AdSense account setup
   - Ad slot component (blends with design)
   - AdBlocker detection utility
   - Ad placement strategy (non-intrusive)

### Acceptance Criteria
- [ ] All packages install successfully with `pnpm install`
- [ ] `pnpm test` runs (even if tests are failing - TDD approach)
- [ ] Design tokens accessible in React app
- [ ] Analytics tracking sends events to existing analytics API
- [ ] 500+ movies in seed data file
- [ ] Vector DB connected and embeddings generated for seed data
- [ ] Similarity search returns relevant results
- [ ] CDK synth succeeds for all environments
- [ ] SNS topics created for notifications
- [ ] AdSense account approved and ad units created
- [ ] AdBlocker detection works correctly

---

## Phase 1: Landing Page + Auth

**Goal:** Marketing landing page with early access signup + Cognito authentication

### Pages
1. **Landing Page (`/`)**
   - Hero section with pitch
   - 3 key benefits (Instant swipe deck, Daily recommendations, Where-to-watch chips)
   - OTT logos (social proof)
   - "How It Works" section
   - Early access signup form
   - Footer with links

2. **For Users Page (`/for-you`)**
   - Why sign up to WatchNext
   - Current features:
     - Personalized swipe feed
     - Daily recommendations
     - Multi-language support (5 languages)
     - OTT availability tracking
     - Watchlist and favorites
     - Search and discovery
   - Upcoming features (upsell):
     - Premium tier (₹49/month)
     - LLM-powered explanations
     - Chat with movie archetypes
     - Early access to new releases
     - Ad-free experience
   - Social proof: testimonials, user stats
   - CTA: Join Early Access

3. **For OTTs Page (`/for-otts`)**
   - Why OTTs should collaborate with WatchNext
   - Value propositions:
     - Increase content discoverability
     - Drive traffic to OTT platforms
     - User engagement analytics
     - Targeted content promotion
     - Partnership opportunities
   - Partnership models:
     - Affiliate revenue sharing
     - Featured content placements
     - Co-marketing campaigns
     - API integration for real-time availability
   - Case studies (future)
   - CTA: Request Partnership Demo

4. **Signup Form**
   - Email input (required)
   - Language selection (checkboxes: Tamil, Telugu, Malayalam, Kannada, Hindi)
   - Top 3 genres (optional: Mass Action, Feel-Good, Legal Drama, etc.)
   - Privacy policy link
   - Submit → Store in DynamoDB + Send analytics event

3. **Auth Pages**
   - `/login` - Cognito hosted UI or custom
   - `/signup` - Full registration flow
   - `/forgot-password`

### Backend
- **Lambda: backend-auth**
  - POST /auth/signup - Create Cognito user
  - POST /auth/login - Authenticate user
  - POST /auth/refresh - Refresh JWT token
  - GET /auth/me - Get current user profile

- **Lambda: backend-waitlist**
  - POST /waitlist/signup - Store early access signups
  - GET /waitlist/stats - Admin endpoint for signup stats

### Analytics Events
- `landing_page_view`
- `for_you_page_view`
- `for_otts_page_view`
- `signup_form_view`
- `signup_submit` (success/failure)
- `cta_click` (which CTA)
- `how_it_works_view`
- `partnership_request` (OTT partnership form)

### Acceptance Criteria
- [ ] Landing page loads in < 2s
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Signup form validates inputs
- [ ] Successful signup stores data in DynamoDB
- [ ] Analytics events fire correctly
- [ ] Cognito user pool created
- [ ] Login/signup flows work end-to-end

---

## Phase 2: Onboarding Quiz

**Goal:** Cinematic, delightful quiz to bootstrap user taste profile (skippable, repeatable)

### Quiz Flow
1. **Welcome Screen**
   - "Let's find your perfect picks"
   - "Skip & Start Swiping" button (always visible)

2. **Language Selection** (Step 1)
   - Multiple selection: Tamil, Telugu, Malayalam, Kannada, Hindi
   - Microcopy: "Which languages do you vibe with?"

3. **Vibe Tiles** (Step 2)
   - 8 tiles: Mass Action, Feel-Good, Legal Drama, Emotional Family, Dark Thriller, Slice-of-Life, Crime Investigation, Romantic Comedy
   - Select 3-5 tiles
   - Microcopy: "Pick the vibes you can't resist — we'll do the rest."

4. **Mood Cards** (Step 3)
   - 5 quick swipe-like prompts
   - Example: "Friday night after work?" → Options: Action-packed / Heartwarming / Mind-bending
   - Swipe left/right or tap

5. **Results Screen**
   - "Your taste profile is ready!"
   - Show selected preferences
   - CTA: "Start Swiping" or "Retake Quiz"

### Backend
- **Lambda: backend-content**
  - POST /profile/onboarding - Save onboarding results
  - GET /profile/onboarding - Retrieve onboarding data
  - PUT /profile/onboarding - Update (for retakes)

### Data Model
```typescript
{
  user_id: string;
  onboarding_completed: boolean;
  languages: string[];
  vibes: string[];
  mood_preferences: Record<string, string>;
  onboarding_score: Record<string, number>; // tag weights
  completed_at: string;
}
```

### Acceptance Criteria
- [ ] Quiz is skippable at any step
- [ ] Quiz can be retaken from profile settings
- [ ] Smooth animations (Framer Motion)
- [ ] Results stored in DynamoDB
- [ ] Analytics events: `quiz_start`, `quiz_step_complete`, `quiz_skip`, `quiz_complete`

---

## Phase 3: Swipe Feed

**Goal:** Core addictive swipe interface to learn user taste

### Features
1. **Swipe Card**
   - Movie poster (CloudFront optimized)
   - Title, year, language
   - 3 tag chips (genres/vibes)
   - Swipe actions:
     - Left = Dislike
     - Right = Like
     - Up = Ask Later
     - Down = Skip

2. **Animations**
   - Drag threshold: 30% of card width
   - Release velocity mapping
   - Card exit animation: 500-800ms
   - Next card slides in

3. **Prefetching**
   - Always keep next 5 cards in memory
   - Preload posters via CloudFront

4. **Microcopy Toasts**
   - "Added to your taste!" (like)
   - "We'll avoid similar picks." (dislike)
   - "Ask later saved." (up)
   - "Skipped." (down)

### Backend
- **Lambda: backend-content**
  - GET /swipe/feed - Get next batch of cards (personalized)
  - POST /swipe/action - Record swipe action
  - GET /swipe/stats - User's swipe statistics

### Data Model
```typescript
{
  user_id: string;
  movie_id: string;
  action: 'like' | 'dislike' | 'ask_later' | 'skip';
  timestamp: string;
  context: {
    position_in_feed: number;
    session_id: string;
  };
}
```

### Acceptance Criteria
- [ ] Smooth swipe animations (60fps)
- [ ] Prefetching works (no loading delays)
- [ ] All swipe actions recorded in DynamoDB
- [ ] Analytics events: `swipe`, `card_view`
- [ ] Works on mobile touch and desktop mouse

---

## Phase 4: Recommendations Page

**Goal:** Netflix-style belts with personalized recommendations

### Layout
1. **Daily Picks Belt**
   - "Your Daily Picks" (refreshed daily)
   - Horizontal scroll
   - 10-15 movies

2. **Trending Belt**
   - "Trending Now"
   - Based on global swipe data

3. **Because You Liked Belt**
   - "Because you liked [Movie Name]"
   - Similar movies

4. **By Language Belts**
   - "Tamil Picks for You"
   - "Telugu Blockbusters"
   - etc.

5. **Movie Card Actions**
   - Click → Open detail modal
   - "Add to List" button
   - "Mark as Watched" button

### Backend
- **Lambda: backend-recommendations**
  - GET /recommendations/daily - Daily personalized picks
  - GET /recommendations/trending - Trending movies
  - GET /recommendations/similar/:movieId - Similar movies
  - POST /recommendations/refresh - Trigger daily batch job (cron)

- **Daily Batch Job** (EventBridge cron)
  - Run at 6 AM IST daily
  - Generate recommendations for all active users
  - Store in DynamoDB with TTL (24 hours)

### Acceptance Criteria
- [ ] Belts load in < 1s
- [ ] Horizontal scroll smooth on mobile
- [ ] Daily picks refresh at 6 AM IST
- [ ] Analytics events: `recommendation_view`, `rec_click`, `add_to_list`, `mark_watched`

---

## Phase 5: Search & Discovery

**Goal:** Find movies across Indian OTTs with filters

### Features
1. **Search Bar**
   - Autocomplete (debounced)
   - Search by title, actor, director
   - Recent searches

2. **Filters**
   - Language (multi-select)
   - Genre (multi-select)
   - OTT platform (multi-select)
   - Year range
   - Rating (if available)

3. **Results Grid**
   - Movie cards with posters
   - Infinite scroll
   - Sort by: Relevance, Year, Rating

4. **Movie Detail Modal**
   - Poster, title, year, language
   - Synopsis (1-3 lines)
   - Tags/genres
   - OTT chips (where to watch)
   - User reviews (3 most recent)
   - Actions: Add Review, Add to Watchlist, Play (external link)

### Backend
- **Lambda: backend-content**
  - GET /search?q=query&filters={} - Search movies
  - GET /movies/:id - Get movie details
  - POST /movies/:id/review - Add review
  - GET /movies/:id/reviews - Get reviews

### Acceptance Criteria
- [ ] Search returns results in < 500ms
- [ ] Autocomplete works with debouncing
- [ ] Filters apply correctly
- [ ] Detail modal shows all info
- [ ] Analytics events: `search`, `filter_apply`, `movie_detail_view`, `review_submit`

---

## Phase 6: Profile & Settings

**Goal:** User profile with taste map and settings

### Features
1. **Taste Map**
   - Radar chart of top tags/genres
   - Timeline of swipes
   - Stats: Total swipes, likes, dislikes

2. **My Lists**
   - Watchlist
   - Watched movies
   - Ask Later list

3. **Settings**
   - Notification preferences (daily/weekly)
   - Language preferences
   - Retake onboarding quiz
   - Premium toggle
   - Logout

### Backend
- **Lambda: backend-content**
  - GET /profile - Get user profile
  - PUT /profile - Update profile
  - GET /profile/lists - Get user lists
  - POST /profile/lists/:listId/add - Add to list
  - DELETE /profile/lists/:listId/remove - Remove from list

### Acceptance Criteria
- [ ] Taste map visualizes user preferences
- [ ] Lists load quickly
- [ ] Settings save correctly
- [ ] Analytics events: `profile_view`, `settings_change`, `list_action`

---

## Phase 7: Premium Features

**Goal:** Premium tier (₹49/month) with LLM-powered features

### Features
1. **Ad-Free Experience**
   - Remove all Google AdSense ads
   - Clean, uninterrupted browsing
   - Primary value proposition

2. **LLM Explanations**
   - "Why we picked this for you" (AWS Bedrock)
   - Personalized descriptions

3. **Chat with Archetypes**
   - Chat with character archetypes (e.g., "village leader", "stoic hero")
   - Guardrails for safe conversations

4. **Early Access**
   - New features first
   - Beta feature testing

### Backend
- **Lambda: backend-premium**
  - POST /premium/subscribe - Initiate subscription
  - POST /premium/cancel - Cancel subscription
  - GET /premium/status - Check subscription status
  - POST /premium/chat - LLM chat endpoint (Bedrock)

### Payment Integration
- Razorpay or Stripe for Indian payments
- Subscription management in DynamoDB

### Acceptance Criteria
- [ ] Subscription flow works end-to-end
- [ ] LLM explanations generate correctly
- [ ] Chat with archetypes is safe (guardrails)
- [ ] Analytics events: `premium_view`, `subscribe_click`, `subscription_success`, `chat_message`

---

## DynamoDB Schema (Single-Table Design)

### Table: `watchnext-{stage}`

**Partition Key:** `PK` (string)  
**Sort Key:** `SK` (string)  
**GSI1:** `GSI1PK` / `GSI1SK`  
**GSI2:** `GSI2PK` / `GSI2SK`

### Access Patterns

| Entity | PK | SK | GSI1PK | GSI1SK |
|--------|----|----|--------|--------|
| User Profile | `USER#<userId>` | `PROFILE` | - | - |
| Onboarding | `USER#<userId>` | `ONBOARDING` | - | - |
| Swipe | `USER#<userId>` | `SWIPE#<timestamp>` | `MOVIE#<movieId>` | `SWIPE#<timestamp>` |
| Movie | `MOVIE#<movieId>` | `METADATA` | `LANG#<language>` | `MOVIE#<movieId>` |
| Review | `MOVIE#<movieId>` | `REVIEW#<userId>#<timestamp>` | `USER#<userId>` | `REVIEW#<timestamp>` |
| Watchlist | `USER#<userId>` | `LIST#watchlist#<movieId>` | - | - |
| Recommendation | `USER#<userId>` | `REC#<date>` | - | - |
| Waitlist | `WAITLIST#<email>` | `METADATA` | - | - |
| OTT Partnership | `OTT#<email>` | `PARTNERSHIP_REQUEST` | - | - |

---

## Vector Database Strategy

### Why Vector DB from Day 1?
- **Personalized recommendations**: Map user preferences (watchlist, swipes) to movie embeddings
- **Semantic search**: Find movies by meaning, not just keywords
- **Cold start problem**: Better recommendations for new users
- **Scalability**: Efficient similarity search at scale

### Vector DB Options (Cost Comparison)

| Option | Cost (1K users) | Cost (10K users) | Pros | Cons |
|--------|-----------------|------------------|------|------|
| **Pinecone** (Free tier) | $0 (up to 1M vectors) | $70/month | Managed, easy setup, good docs | Limited free tier |
| **Qdrant** (Self-hosted) | $10/month (EC2 t3.small) | $30/month (t3.medium) | Open source, full control | Requires maintenance |
| **Weaviate Cloud** | $25/month (Sandbox) | $100/month | Managed, GraphQL API | More expensive |
| **OpenSearch Serverless** | $90/month (min) | $200+/month | AWS native, integrated | Very expensive |

**Recommendation for MVP:** Start with **Pinecone free tier** (1M vectors, 100 queries/day). Migrate to Qdrant self-hosted if costs grow.

### Vector DB Schema

**Movie Embeddings:**
```typescript
{
  id: string;                    // movie_id
  vector: number[];              // 384-dim embedding (all-MiniLM-L6-v2)
  metadata: {
    title: string;
    year: number;
    language: string;
    genres: string[];
    tags: string[];
    ottFlags: Record<string, boolean>;
  };
}
```

**User Preference Embeddings:**
```typescript
{
  id: string;                    // user_id
  vector: number[];              // Aggregated from liked movies
  metadata: {
    languages: string[];
    top_genres: string[];
    last_updated: string;
  };
}
```

### Embedding Generation
- **Model**: `all-MiniLM-L6-v2` (384 dimensions, fast, good quality)
- **Library**: `@xenova/transformers` (runs in Node.js Lambda)
- **Input**: Concatenate `title + genres + tags + description`
- **Update frequency**: 
  - Movies: On creation/update
  - Users: After every 5 swipes or daily batch

### Sync Strategy (DynamoDB → Vector DB)

**On User Action (Real-time):**
1. User swipes/adds to watchlist → DynamoDB
2. Lambda trigger (DynamoDB Streams) → Update user embedding
3. Aggregate liked movies → Generate new user vector
4. Upsert to vector DB

**Batch Sync (Daily):**
1. EventBridge cron (6 AM IST)
2. Lambda reads all users with activity in last 24h
3. Regenerate user embeddings
4. Bulk upsert to vector DB

### Query Patterns

**1. Personalized Recommendations:**
```typescript
// Query vector DB with user's preference vector
const results = await vectorDB.query({
  vector: userEmbedding,
  topK: 20,
  filter: {
    language: { $in: userLanguages },
    ottFlags: { $exists: true }
  }
});
```

**2. Similar Movies:**
```typescript
// Query with movie's vector
const results = await vectorDB.query({
  vector: movieEmbedding,
  topK: 10,
  filter: {
    id: { $ne: movieId } // Exclude same movie
  }
});
```

**3. Semantic Search:**
```typescript
// Generate embedding from search query
const queryEmbedding = await generateEmbedding(searchQuery);
const results = await vectorDB.query({
  vector: queryEmbedding,
  topK: 50
});
```

---

## Analytics Integration

### Project Setup
```json
{
  "project_id": "proj_watchnext_web",
  "api_key": "ak_live_watchnext_...",
  "secret_key": "sk_live_watchnext_...",
  "allowed_origins": [
    "https://watchnext.co.in",
    "https://dev.watchnext.co.in",
    "https://staging.watchnext.co.in"
  ],
  "rate_limit": 100000
}
```

### Event Schema

**Base Event Structure:**
```typescript
{
  event_name: string;
  timestamp: string;
  platform: 'web' | 'mobile';
  user_id?: string;
  session_id: string;
  properties: Record<string, any>;
}
```

**Events:**
- `landing_page_view`
- `for_you_page_view`
- `for_otts_page_view`
- `signup_form_view`
- `signup_submit` (success/failure)
- `cta_click` (which CTA)
- `partnership_request` (OTT partnership form)
- `quiz_start`
- `quiz_step_complete` (step number)
- `quiz_skip`
- `quiz_complete`
- `swipe` (action, movie_id)
- `card_view` (movie_id)
- `recommendation_view` (belt_type)
- `rec_click` (movie_id, belt_type)
- `search` (query, filters)
- `movie_detail_view` (movie_id)
- `review_submit` (movie_id)
- `add_to_list` (list_type, movie_id)
- `mark_watched` (movie_id)
- `profile_view`
- `settings_change` (setting_name)
- `premium_view`
- `subscribe_click`
- `subscription_success`
- `push_notification_sent`
- `push_notification_clicked`
- `ad_impression` (ad_slot, page)
- `ad_click` (ad_slot, page)
- `adblocker_detected`
- `adblocker_banner_view`
- `adblocker_banner_dismiss`
- `adblocker_banner_upgrade_click`

### Key KPIs
- **Swipe throughput**: Swipes per active user / day
- **Time per session**: Average session duration
- **Conversion**: Signup → Onboarding complete
- **Retention**: D1, D7, D30
- **CTR on OTT chips**: Click-through rate
- **Early-access signup rate**: Landing page → Signup
- **Ad viewability**: % of users without AdBlockers
- **Ad CTR**: Click-through rate on ads
- **Premium conversion**: Free → Premium upgrade rate
- **AdBlocker conversion**: AdBlocker users → Premium upgrade

---

## Design System

### Color Palette
```css
--primary: #FF5A5F;        /* Accent */
--dark-bg: #0B0B0C;        /* Dark background */
--card-bg: #16171A;        /* Card background */
--muted-text: #A1A1AA;     /* Muted text */
--success: #22C55E;        /* Success */
--error: #EF4444;          /* Error */
--white: #FFFFFF;
--black: #000000;
--ad-bg: #1A1B1E;          /* Ad container background (subtle) */
--ad-border: #2A2B2E;      /* Ad container border */
```

### Typography
- **Font Family**: Inter (system fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto)
- **Headings**: 700 weight
- **Body**: 400 weight
- **Sizes**: 12px, 14px, 16px, 18px, 24px, 32px, 48px

### Components
- **Button**: primary, secondary, ghost variants
- **Card**: poster + metadata
- **Swipe Deck Container**: drag-enabled card stack
- **Tag Chip**: small/big variants
- **Modal**: detail modal, consent modal
- **Toast**: success, error, info
- **Ad Slot**: native-style ad container (blends with UI)
- **AdBlocker Banner**: gentle prompt to support or upgrade

### Animation Timing
- **Hover**: 200-350ms easing
- **Swipe exit**: 500-800ms
- **Modal open/close**: 300ms
- **Toast**: 200ms in, 3s display, 200ms out

---

## Content Curation

### Seed Data Requirements
- **Initial**: 500-1000 movies
- **Phase 2**: 2000-3000 movies
- **Phase 3**: 5000+ movies

### Schema
```typescript
{
  id: string;                    // Unique ID
  title: string;                 // Movie title
  year: number;                  // Release year
  type: 'movie' | 'series';      // Content type
  language: string;              // Primary language
  genres: string[];              // Genres
  tags: string[];                // Vibe tags
  posterURL: string;             // Poster image URL
  shortDescription: string;      // <= 140 chars
  ottFlags: {                    // OTT availability
    netflix: boolean;
    prime: boolean;
    hotstar: boolean;
    jio: boolean;
    aha: boolean;
    zee5: boolean;
    sonyliv: boolean;
    sunnxt: boolean;
  };
  imdbId?: string;               // Optional IMDb ID
  tmdbId?: string;               // Optional TMDb ID
}
```

### Curation Guidelines
See `docs/CONTENT_CURATION.md` for detailed guidelines for curators.

---

## Deployment

### Environments
- **dev**: Development environment (auto-deploy on push to `dev` branch)
- **staging**: Staging environment (auto-deploy on push to `staging` branch)
- **prod**: Production environment (manual deploy from `main` branch)

### GitHub Actions Workflows

**1. web-app-deploy.yml**
- Build React app
- Upload to S3
- Invalidate CloudFront cache
- Runs on push to `dev`, `staging`, `main` branches

**2. backend-deploy.yml**
- Build Lambda functions
- Deploy via CDK
- Run smoke tests
- Runs on push to `dev`, `staging`, `main` branches

**3. ci.yml**
- Run tests
- Run linting
- Check TypeScript compilation
- Runs on all PRs

### Deployment Commands
```bash
# Deploy to dev
pnpm deploy:dev

# Deploy to staging
pnpm deploy:staging

# Deploy to prod
pnpm deploy:prod
```

---

## Cost Estimates

### MVP (1000 MAU)
| Service | Usage | Monthly Cost |
|---------|-------|--------------|
| S3 + CloudFront | 10GB, 100K requests | $5 |
| API Gateway | 100K requests | $3.50 |
| Lambda | 100K invocations | $2 |
| DynamoDB | 1M reads, 100K writes | $2.50 |
| Cognito | 1000 MAU | Free |
| Pinecone (Free tier) | 1M vectors, 100 queries/day | $0 |
| SNS | 30K messages | $0.015 |
| Analytics (existing) | 100K events | $0 (already paid) |
| **Total Cost** | | **~$13.02/month** |
| **Ad Revenue** | 30K impressions @ $3 CPM | **+$90/month** |
| **Premium Revenue** | 50 users @ ₹49/month | **+$2,450/month** |
| **Net Profit** | | **+$2,527/month** |

### Scale (10K MAU)
| Service | Usage | Monthly Cost |
|---------|-------|--------------|
| S3 + CloudFront | 100GB, 1M requests | $15 |
| API Gateway | 1M requests | $35 |
| Lambda | 1M invocations | $8 |
| DynamoDB | 10M reads, 1M writes | $12.50 |
| Cognito | 10K MAU | $275 |
| Pinecone (Starter) | 5M vectors, unlimited queries | $70 |
| SNS | 600K messages | $0.30 |
| Analytics | 1M events | $6 |
| **Total Cost** | | **~$421.80/month** |
| **Ad Revenue** | 300K impressions @ $3 CPM | **+$900/month** |
| **Premium Revenue** | 500 users @ ₹49/month | **+$24,500/month** |
| **Net Profit** | | **+$24,978/month** |

### Alternative (10K MAU with Qdrant)
| Service | Usage | Monthly Cost |
|---------|-------|--------------|
| S3 + CloudFront | 100GB, 1M requests | $15 |
| API Gateway | 1M requests | $35 |
| Lambda | 1M invocations | $8 |
| DynamoDB | 10M reads, 1M writes | $12.50 |
| Cognito | 10K MAU | $275 |
| EC2 (t3.medium) | Qdrant self-hosted | $30 |
| SNS | 600K messages | $0.30 |
| Analytics | 1M events | $6 |
| **Total Cost** | | **~$381.80/month** |
| **Ad Revenue** | 300K impressions @ $3 CPM | **+$900/month** |
| **Premium Revenue** | 500 users @ ₹49/month | **+$24,500/month** |
| **Net Profit** | | **+$25,018/month** |

**Cost Optimization:** Switch to Qdrant self-hosted when Pinecone free tier is exceeded to save $40/month.

**Revenue Notes:**
- Ad revenue assumes 60% viewability (40% AdBlockers)
- Premium conversion rate: 5% (conservative)
- Premium is primary revenue driver, ads offset free user costs

---

## Testing Strategy

### Unit Tests
- All utility functions
- React components (React Testing Library)
- Lambda handlers
- Target: 70% coverage

### Integration Tests
- API endpoints (end-to-end)
- Auth flows
- Swipe actions → DynamoDB
- Recommendations generation

### E2E Tests
- Landing page → Signup
- Onboarding quiz flow
- Swipe feed interactions
- Search and discovery

### Performance Tests
- Page load times (< 2s)
- API response times (< 500ms)
- Swipe animations (60fps)

---

## Security Checklist

- [ ] HTTPS enforced (CloudFront)
- [ ] API throttling configured
- [ ] Cognito user pool with MFA support
- [ ] DynamoDB encryption at rest
- [ ] S3 bucket policies (no public write)
- [ ] CloudFront signed URLs for sensitive content
- [ ] Input validation (Zod schemas)
- [ ] Rate limiting per user
- [ ] CORS configured correctly
- [ ] Secrets in AWS Secrets Manager
- [ ] IAM roles with least privilege

---

## Google AdSense Integration

### Monetization Strategy
- **Free users**: See ads (Google AdSense)
- **Premium users (₹49/month)**: Ad-free experience
- **Goal**: Offset infrastructure costs for free users

### Ad Placement Strategy (Non-Intrusive)

**1. Recommendations Page**
- **Native ad belt**: Between recommendation belts (every 3rd belt)
- **Style**: Matches movie card design with "Sponsored" label
- **Format**: Horizontal scroll, 3-4 ad cards

**2. Search Results**
- **In-feed ad**: After every 10 search results
- **Style**: Blends with movie cards, subtle "Ad" badge
- **Format**: Single card in grid

**3. Movie Detail Modal**
- **Bottom banner**: Below OTT chips, above reviews
- **Style**: Minimal, matches modal background
- **Format**: 320x50 or 300x250 responsive

**4. Profile Page**
- **Sidebar ad**: Right side on desktop (hidden on mobile)
- **Style**: Vertical banner, matches dark theme
- **Format**: 160x600 or 300x600

**5. Landing Page**
- **Footer ad**: Above footer, after all content
- **Style**: Full-width banner, subtle
- **Format**: 728x90 or responsive

**Ad-Free Zones (Never show ads):**
- Onboarding quiz (preserve delightful experience)
- Swipe feed (core addictive feature)
- Login/signup pages
- Payment/checkout pages

### AdSense Implementation

**Component: AdSlot**
```typescript
interface AdSlotProps {
  slot: string;           // AdSense ad unit ID
  format: 'horizontal' | 'vertical' | 'rectangle' | 'responsive';
  className?: string;
}

// Usage
<AdSlot 
  slot="1234567890" 
  format="horizontal" 
  className="my-4" 
/>
```

**Features:**
- Lazy loading (only load when in viewport)
- Respects user's premium status (hide if premium)
- Tracks impressions and clicks via analytics
- Graceful fallback if ad fails to load
- Dark theme styling to blend with UI

### AdBlocker Detection

**Detection Method:**
1. Attempt to load AdSense script
2. Check if ad container is hidden/blocked
3. Set `adBlockerDetected` flag in state

**User Experience:**
- **First detection**: Show gentle banner (dismissible)
- **Banner message**: "We noticed you're using an ad blocker. Ads help us keep WatchNext free. Consider supporting us by upgrading to Premium for just ₹49/month."
- **CTAs**: 
  - "Upgrade to Premium" (primary)
  - "Disable AdBlocker" (secondary)
  - "Dismiss" (ghost button)
- **Frequency**: Show once per session, max 3 times total
- **Tone**: Friendly, not aggressive

**AdBlocker Banner Component:**
```typescript
interface AdBlockerBannerProps {
  onUpgrade: () => void;
  onDismiss: () => void;
}

// Placement: Top of page (sticky) or bottom (toast-style)
```

**Analytics Tracking:**
- `adblocker_detected`: When AdBlocker is detected
- `adblocker_banner_view`: Banner shown to user
- `adblocker_banner_dismiss`: User dismisses banner
- `adblocker_banner_upgrade_click`: User clicks upgrade CTA

### AdSense Setup Checklist

**Phase 0:**
- [ ] Apply for Google AdSense account
- [ ] Add site to AdSense (watchnext.co.in)
- [ ] Wait for approval (1-2 weeks)
- [ ] Create ad units (5 units for different placements)
- [ ] Get ad unit IDs

**Phase 1:**
- [ ] Implement AdSlot component
- [ ] Add AdSense script to index.html
- [ ] Test ad rendering in dev environment
- [ ] Implement AdBlocker detection
- [ ] Create AdBlocker banner component

**Phase 2+:**
- [ ] Place ads in recommendations page
- [ ] Place ads in search results
- [ ] Place ads in movie detail modal
- [ ] Place ads in profile page
- [ ] A/B test ad placements for optimal revenue

### Revenue Projections

**Assumptions:**
- CPM (Cost Per Mille): $2-5 for Indian traffic
- Ad viewability: 60% (40% use AdBlockers)
- Pages per session: 5
- Sessions per MAU: 10/month

**Revenue Estimates:**

| MAU | Ad Impressions/Month | Revenue (CPM $3) | Premium Users (5%) | Premium Revenue | Total Revenue |
|-----|----------------------|------------------|--------------------|-----------------|--------------|
| 1K | 30K (60% viewable) | $90 | 50 | $2,450 (₹200K) | $2,540 |
| 10K | 300K | $900 | 500 | $24,500 (₹2M) | $25,400 |
| 50K | 1.5M | $4,500 | 2,500 | $122,500 (₹10M) | $127,000 |

**Break-even Analysis:**
- Infrastructure cost at 10K MAU: ~$382/month
- Ad revenue at 10K MAU: ~$900/month
- Premium revenue at 10K MAU (5% conversion): ~$24,500/month
- **Total revenue**: $25,400/month
- **Profit margin**: 98.5%

**Key Insight**: Even with low ad revenue, premium subscriptions drive profitability. Ads primarily offset costs for free users.

---

## Push Notifications (AWS SNS)

### Why SNS instead of Pinpoint?
- **Cost**: SNS is pay-per-message ($0.50 per 1M messages)
- **Simplicity**: Direct integration with Lambda
- **Flexibility**: Works with web push, mobile push, SMS, email
- **Pinpoint**: More expensive, overkill for MVP (designed for marketing campaigns)

### SNS Topics

**1. Daily Recommendations Topic**
- Trigger: Daily batch job (6 AM IST)
- Message: "Your daily picks are ready! 🎬"
- Target: All active users with notifications enabled

**2. New Content Topic**
- Trigger: New movies added to catalog
- Message: "New [Language] movies added! Check them out."
- Target: Users who prefer that language

**3. Watchlist Updates Topic**
- Trigger: Movie in watchlist now available on OTT
- Message: "[Movie Name] is now on [OTT Platform]!"
- Target: Users with that movie in watchlist

### Implementation

**Lambda: backend-notifications**
```typescript
// Send push notification
POST /notifications/send
{
  user_id: string;
  topic: 'daily_recs' | 'new_content' | 'watchlist_update';
  message: string;
  data: Record<string, any>;
}

// Subscribe user to topic
POST /notifications/subscribe
{
  user_id: string;
  endpoint: string;  // Web push endpoint or mobile token
  platform: 'web' | 'ios' | 'android';
}

// Unsubscribe user
DELETE /notifications/unsubscribe
{
  user_id: string;
}
```

**Web Push Setup:**
1. Service Worker registration
2. Request notification permission
3. Get push subscription endpoint
4. Send endpoint to backend → Store in DynamoDB
5. Backend publishes to SNS → SNS sends to endpoint

**Cost Estimate:**
- 1K users, 1 notification/day = 30K messages/month = $0.015/month
- 10K users, 2 notifications/day = 600K messages/month = $0.30/month

---

## Future Enhancements

### High Priority
- [ ] Mobile apps (React Native)
- [ ] OTT scraper for nightly refresh
- [ ] Migrate to Qdrant if Pinecone costs grow
- [ ] Pre-aggregated recommendation tables

### Medium Priority
- [ ] LLM-powered explanations (AWS Bedrock)
- [ ] Chat with archetypes (premium)
- [ ] Multi-language UI (i18n)
- [ ] Social sharing features
- [ ] SMS notifications (SNS)

### Low Priority
- [ ] OTT partnerships & affiliate flows
- [ ] Global site (watchnext.app) with separate content
- [ ] Advanced AI: multimodal trailers, summarization
- [ ] Scene-based recommendations
- [ ] Migrate to OpenSearch if vector DB needs grow

---

## Success Metrics

### Technical Success
- 99.9% uptime
- < 2s page load time
- < 500ms API response time (p95)
- < 1% error rate

### Business Success
- 1000 MAU by month 3
- 50% signup → onboarding completion
- 20% D7 retention
- 10 swipes per active user / day
- 5% premium conversion rate
- 60% ad viewability (40% AdBlockers)
- $2,500+ monthly revenue by month 3

### User Success
- 4.5+ star rating (if app store)
- < 5% churn rate
- 80% user satisfaction (surveys)

---

## References

- [Phase 0 Complete](./PHASE_0_FOUNDATION.md)
- [Phase 1 Complete](./PHASE_1_LANDING_AUTH.md)
- [Phase 2 Complete](./PHASE_2_ONBOARDING_QUIZ.md)
- [Phase 3 Complete](./PHASE_3_SWIPE_FEED.md)
- [Phase 4 Complete](./PHASE_4_RECOMMENDATIONS.md)
- [Phase 5 Complete](./PHASE_5_SEARCH_DISCOVERY.md)
- [Rollout Plan](./ROLLOUT_PLAN.md)
- [Analytics Events](./docs/ANALYTICS.md)
- [Content Curation Guide](./docs/CONTENT_CURATION.md)
- [API Documentation](./docs/API.md)

---

**Manifest Version:** 1.0  
**Project Status:** 🔄 Phase 0 - Foundation  
**Estimated MVP Timeline:** 25-34 days  
**Target Launch:** Q1 2025  
**Domain:** watchnext.co.in  
**Monthly Cost (MVP):** ~$13 (1K MAU)
