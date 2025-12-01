# WatchNext - Personalized Indian Content Discovery

> Swipe, teach your taste, and get daily picks across Tamil, Telugu, Malayalam, Kannada, and Hindi — curated & personalized like a friend.

## 🎯 Project Status

**Current Phase:** Phase 1 - Landing Page + Auth  
**Progress:** 🔄 In Progress  
**Domain:** watchnext.co.in  
**Launch Target:** Q1 2025

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Start development
pnpm dev

# Build all packages
pnpm build
```

## 📦 Packages

- `packages/web-app` - React application (Vite + TypeScript + Tailwind)
- `packages/backend-auth` - Cognito authentication handlers
- `packages/backend-content` - Movies, swipes, recommendations API
- `packages/backend-recommendations` - Daily batch recommendation job
- `packages/infra` - AWS CDK infrastructure definitions
- `packages/shared` - Shared types, schemas, utilities

## 🏗️ Architecture

- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: AWS Lambda (Node.js 18+, TypeScript)
- **Database**: DynamoDB (single-table design)
- **Vector DB**: Pinecone (free tier) → Qdrant (at scale)
- **Auth**: AWS Cognito
- **Analytics**: Existing Firehose → S3 → Athena pipeline
- **Hosting**: S3 + CloudFront
- **Monetization**: Google AdSense + Premium (₹49/month)

## 📊 Key Features

### MVP (Phase 0-3)
- ✅ Cinematic onboarding quiz
- ✅ Tinder-like swipe feed
- ✅ Netflix-style recommendation belts
- ✅ OTT availability tracking (8 platforms)
- ✅ Multi-language support (5 languages)
- ✅ Ad-supported free tier

### Premium (₹49/month)
- 🎯 Ad-free experience
- 🤖 LLM-powered explanations
- 💬 Chat with movie archetypes
- ⚡ Early access to features

## 🎨 Design System

**Color Palette:**
- Primary: `#FF5A5F` (Accent)
- Dark BG: `#0B0B0C`
- Card: `#16171A`
- Muted: `#A1A1AA`

**Typography:** Inter (700 headings, 400 body)

## 📈 Metrics & Goals

**Month 3 Targets:**
- 1,000 MAU
- 50% signup → onboarding completion
- 20% D7 retention
- 5% premium conversion
- $2,500+ monthly revenue

## 🔗 Documentation

- [Project Manifest](./PROJECT_MANIFEST.md) - Complete project plan
- [Phase 0 Progress](./PHASE_0_FOUNDATION.md) - Current phase details
- [API Documentation](./docs/API.md)
- [Analytics Events](./docs/ANALYTICS.md)
- [Content Curation Guide](./docs/CONTENT_CURATION.md)

## 📝 Development Log

See [LEARNINGS.md](./LEARNINGS.md) for implementation insights and decisions.

---

**Built with ❤️ for Indian cinema lovers**
