# WatchNext — Sonnet 4.5 Manifest

**Purpose:** Provide a single, developer/creative-ready manifest for a Claude Sonnet 4.5 agent to design key marketing pages and early product pages that create buzz and drive signups. This manifest synthesizes the entire plan discussed in our conversation (India-first streaming discovery product: watchnext.co.in). It covers launch MVP through long-term features, page content, priority tasks, and assets required.

---

## 1) High-level product summary (for the agent)

WatchNext (watchnext.co.in) is an India-first personalized content discovery product for movies + TV shows. The core early-experience is a Tinder-style swipe deck that captures likes/dislikes/ask-later/skip to build a taste profile. Day-1 must feel addictive: instant swiping, rich catalog (500–1,000 curated Indian titles), and "where to watch" chips for major OTT platforms.

Key constraints for the Sonnet agent:
- Ultra-fast MVP: user must start swiping immediately. No blocking external scrapers required for Day-1.
- Indian tone & regional sensibility (Tamil, Telugu, Malayalam, Kannada, Hindi) while keeping language in English for UI copy.
- Vector search / embedding pipeline integrated from day one (infrastructure placeholder) but the UX for vector-powered features can be initially dormant.
- GDPR/DPDP aware: include cookie consent & privacy modal copy.

---

## 2) Manifest structure (what to output)

1. **Priority marketing pages (deliver first):** Landing (hero + waitlist), Early Access / Signup, Social tiles, Email capture modal, Announcement blog snippet, Press kit one-pager.
2. **Core product pages (deliver next):** Onboarding (O3 personality quiz), Swipe feed (deck UI), Movie detail modal, Recommendations page, Profile (taste map + history), Premium conversion page.
3. **Operational pages:** About, Privacy & Terms (DPDP-aware), Contact / Partnership (OTT partners), Roadmap (public-facing features timeline).
4. **Assets & content pack:** Suggested hero images, taglines, microcopy, sample metadata for 20 showcase titles, social copy & launch email templates.
5. **Design tokens & sample components:** color palette suggestion, typography, button styles, card layouts, responsive layout rules.
6. **Interaction specs:** swipe gestures, haptics, animation durations, prefetch strategies, error states, empty-state copy.
7. **Analytics manifest:** event schema for all required Day-1 events and suggested dashboards (Athena + CloudWatch metrics to watch).
8. **Feature backlog:** prioritized list from Day-1 to 12 months (with brief acceptance criteria per feature).

Each page deliverable must include: hero headline + 3 supporting bullets, CTA text, social preview title + description, 3 variations of copy (short, medium, long), and required assets (image sizes, alt text).

---

## 3) Priority marketing pages — detailed requirements

### A. Landing / Hero (primary conversion: waitlist / early access)
- **Goal:** convert visitors into email signups and app early-access testers.
- **Hero headline (short):** Discover What to Watch Next — India’s personal taste engine for movies & shows.
- **Sub-headline (long):** Swipe, teach your taste, and get daily picks across Tamil, Telugu, Malayalam, Kannada, and Hindi — curated & personalized like a friend.
- **3 bullets:** Instant swipe deck; Daily recommendations added to your list; Where-to-watch chips for major OTTs.
- **Primary CTA:** Join Early Access (email)
- **Secondary CTA:** See How It Works (anchor to how it works section)
- **Social preview:** Title: WatchNext — Your Personal Indian Content Finder. Description: Get curated picks daily. Swipe to teach your taste.
- **Assets needed:** hero poster (1920×1080), mobile hero (1080×1920), logo (svg), favicon (48×48), dark and light versions.
- **SEO meta suggestions:** keywords (Indian movies, Tamil movies, where to watch India, movie recommendations India)

### B. Early Access / Signup Page
- Headline: Be the first to try WatchNext
- Short form: email + preferred languages (checkboxes) + optional favorite genres
- Privacy snippet: link to privacy modal: “We store only what we need — see our privacy policy.”
- Post-signup: “Thanks — you’ll get an invite in Wave #X” + CTA: Share on WhatsApp/Telegram

### C. Social tiles / Announcement images
- 4 sizes: Instagram feed (1080×1080), Instagram Story (1080×1920), Twitter card (1200×675), Facebook OG (1200×630)
- Copy variations: teaser lines + CTA: Join Early Access

### D. Press one-pager (single page PDF)
- Tagline, problem statement, product snapshot, founding note, contact info, CTA: request demo / partnership

---

## 4) Core product pages — detailed specs

### 1) Onboarding (O3: cinematic quiz) — must be delightful
- **Flow:** language selection (multiple), 6–8 vibe tiles (Mass Action, Feel-Good, Legal Drama, Emotional Family, Dark Thriller, Slice-of-Life, Crime Investigation, Romantic Comedy), mood cards (5 quick swipe-like prompts), optional actor choices
- **Result:** onboardingScore vector (tags & weights) stored in profile
- **Microcopy:** playful and cinematic voice. e.g., "Pick the vibes you can't resist — we'll do the rest."
- **Assets:** tile icons for each vibe (128×128) + short sample GIF showing swipe interaction

### 2) Swipe Feed (core addictive view)
- **Behavior:** show 1 card at a time with posters + title + year + language + 3-tag chips + actions (left=dislike, up=ask later, right=like, down=skip)
- **Prefetch:** always keep next 5 cards in memory; preload posters using CloudFront prefetch
- **Animations:** card swipe with Framer Motion: drag threshold 30% of width, release velocity mapping to swipe
- **Microcopy:** status toast for actions: "Added to your taste!" / "We'll avoid similar picks." / "Ask later saved."
- **CTA:** View Today’s Picks / View Profile

### 3) Movie Detail Modal
- **Content:** poster, synopsis (1–3 lines), tags, OTT chips (from JSON), user reviews (3 most recent), CTA: Add Review / Add to Watchlist / Play (external link)
- **Where-to-watch UI:** chips showing platform icons; tooltip shows "Available on Netflix (watch)" or "Check" (link opens platform search)

### 4) Recommendations Page
- **Layout:** daily appended recommendations list (infinite scroll), trending bucket, "Because you liked..." mini lists
- **Feature:** ability to "Save to my list" and mark "Watched"

### 5) Profile / Taste Map
- **Visualization:** radar chart of top tags, timeline of swipes, saved/reviewed items
- **Settings:** notification preferences (daily/weekly), premium toggle

### 6) Premium Page
- **Copy:** premium benefits (LLM explanations, chat with archetype characters, ad-free, early releases), price: ₹49/month suggested
- **CTA:** Start 7-day trial

---

## 5) Interaction & UI standards (tokens & components)

**Color palette (suggested):**
- Primary: #FF5A5F (accent)
- Dark BG: #0B0B0C
- Card: #16171A
- Muted text: #A1A1AA
- Success: #22C55E
- Error: #EF4444

**Typography:** Inter (system fallback), headings: 700 weight, body 400.

**Components to deliver:**
- Button (primary/secondary/ghost)
- Card (poster + meta)
- Swipe deck container
- Tag chip (small/big)
- Modal (detail)
- Consent modal (cookie/analytics)

**Animation & timing:** 200–350ms easing for hover, 500–800ms for swipe card exit animation.

---

## 6) Analytics manifest (events & KPIs)

**Event schema (Day-1 minimal):**
- session_start, page_view, swipe, recommendation_view, rec_click, review_submit, signup
- all events include: env, appVersion, clientId, uid?, ts, meta

**Key Day-1 KPIs:**
- Swipe throughput (swipes per active user / day)
- Time per session
- Conversion: signup → onboarding complete
- Daily retention (D1, D7)
- CTR on where-to-watch chips
- Early-access signup rate

**Dashboards:** CloudWatch for realtime errors & latency, Athena + QuickSight for product queries weekly.

---

## 7) Feature backlog (priority order)

**MVP (Day-1):**
- Curated catalog JSON (500–1,000 titles) with OTT flags
- Onboarding O3 quiz
- Swipe feed & actions + simple reviews
- Landing & signup form
- Firehose analytics → S3
- IAM + Test/Prod accounts + CDK skeleton
- Vector embeddings generated and stored (S3) but vector search disabled

**Phase 2 (Weeks 3–8):**
- DynamoDB single-table & real data persistence
- Cognito auth (Google, FB, Microsoft)
- Daily recommendation batch + per-user rec history
- Activate vector search: OpenSearch Serverless or hosted vector DB
- Minimal OTT scraper for nightly refresh
- PostHog or product-analytics trial (optional)

**Phase 3 (3–6 months):**
- LLM-powered explanations & Reranker
- "Chat with archetypes" premium feature (Bedrock/LLM with guardrails)
- Mobile apps (React Native)
- Paid subscription flows

**Phase 4 (6–12 months):**
- OTT partnerships & affiliate flows
- Global site (watchnext.app / watchnext.global) with separate content
- Advanced AI features: multimodal trailers, summarization, scene-based recommendations

Each feature entry must include acceptance criteria and metrics to measure success.

---

## 8) Content curation & outsourcing instructions (to hand to curators)

Provide the curators a Google Sheet with clear columns: id, title, year, type, language, genres, tags, posterURL, shortDescription (<= 140 chars), ott flags (Netflix/Prime/Hotstar/Jio/Aha/Zee5/SonyLiv/SunNXT), references.

**Quality checklist for each row:**
- Title spelling accurate
- Poster image is 400px+ and official
- OTT flags verified by official platform or JustWatch listing
- Short description unique (no copy/paste)

**Delivery cadence:** 200 titles/day target. 5–7 day turnaround for 1,000 titles.

---

## 9) Assets, copy & sample data (provide to Sonnet agent)

- Provide 20 sample titles (ID, poster, short desc). Include 6 hero-ready posters. Sonnet should generate 6 hero variations and a set of social tiles + 3 sample email subject lines and 3 prefilled tweets.

**Sample email subject lines:**
- "You don’t have to scroll — WatchNext picks for you"
- "Join WatchNext: Personalized picks for Indian movie lovers"
- "Get access: swipe your taste, get daily picks"

**Sample social teasers:**
- "Swipe. Teach your taste. Watch better. Early access open — join now. #WatchNext"

---

## 10) Deliverables expected from the Sonnet 4.5 agent

1. Landing page copy + 3 hero art directions (desktop & mobile) + social tiles
2. Early-access signup page copy + UX flow (email capture + language checkboxes)
3. Onboarding quiz page flow & copy (microcopy for each card + results copy)
4. Swipe deck micro-interactions spec (animation, haptics, microcopy)
5. Movie detail modal template copy + where-to-watch UI copy
6. Press one-pager & email templates
7. Style token file (colors, type, button rules)
8. A short content-curation brief for freelancers (exact sheet + acceptance criteria)

Each output should be provided in plain text + optional Figma-ready asset list (image sizes + copy). Avoid rendering base64 images inline; provide asset specs only.

---

## 11) Implementation notes for Sonnet (how to behave)

- Keep copy concise, emotive, and culturally sensitive to South Indian cinema fans. Use simple English suitable for all literacy levels.
- Propose multiple variations (casual, premium, film-buff) for hero copy so we can A/B test quickly.
- Provide explicit CTAs and microcopy for error/empty states.
- Avoid copyrighted character impersonations in sample copy; use archetypes ("village leader", "stoic hero") unless licensed.
- Include privacy & consent modal copy tuned for DPDP compliance.

---

## 12) Questions for clarification (answer one at a time)
1. For early-access signup, do you want to collect **only email + languages** (fastest), or collect **email + languages + top 3 favourite actors/genres**? (pick one)
2. Should the onboarding quiz be *mandatory* on first open, or *skippable* with a "Skip & Start Swiping" option? (pick one)
3. For social tiles, do you want **film poster collages** (requires poster asset rights check) or **illustrative brand-first designs** (no poster rights needed)? (pick one)
4. Any restrictions on tone? (e.g., very casual, very formal, film-critic tone)

---

_End of manifest._

