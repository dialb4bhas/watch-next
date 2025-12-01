# Analytics Integration

WatchNext uses the existing analytics framework (Firehose → S3 → Athena) for event tracking.

## Setup

### 1. Add Project to Analytics DynamoDB

Add the following entry to your analytics `ProjectsTable`:

```json
{
  "project_id": "proj_watchnext_web",
  "api_key": "ak_live_watchnext_[generate_random_32_chars]",
  "secret_key": "sk_live_watchnext_[generate_random_32_chars]",
  "allowed_origins": [
    "https://watchnext.co.in",
    "https://dev.watchnext.co.in",
    "https://staging.watchnext.co.in",
    "http://localhost:3000"
  ],
  "created_at": "2025-01-15T00:00:00Z",
  "rate_limit": 100000
}
```

### 2. Configure Environment Variables

Create `.env.local` in `packages/web-app/`:

```bash
VITE_ANALYTICS_PROJECT_ID=proj_watchnext_web
VITE_ANALYTICS_API_KEY=ak_live_watchnext_...
VITE_ANALYTICS_AUTH_ENDPOINT=https://your-analytics-api.com/auth/token
VITE_ANALYTICS_INGEST_ENDPOINT=https://your-analytics-api.com/v1/event
VITE_ANALYTICS_ENABLED=true
```

## Usage

### Track Page Views

```typescript
import { usePageView } from '@/hooks/useAnalytics';

function MyPage() {
  usePageView('page_name');
  return <div>...</div>;
}
```

### Track Custom Events

```typescript
import { useAnalytics } from '@/hooks/useAnalytics';

function MyComponent() {
  const { track } = useAnalytics();

  const handleClick = () => {
    track('cta_click', { 
      cta: 'signup', 
      location: 'hero' 
    });
  };

  return <button onClick={handleClick}>Sign Up</button>;
}
```

### Track with User ID

```typescript
track('subscription_success', { plan: 'premium' }, userId);
```

## Event Schema

All events follow this structure:

```typescript
{
  event_name: string;
  timestamp: string;        // ISO 8601
  platform: 'web' | 'mobile';
  user_id?: string;
  session_id: string;
  properties: Record<string, any>;
}
```

## Event Types

### Landing & Marketing
- `landing_page_view` - Landing page viewed
- `for_you_page_view` - For Users page viewed
- `for_otts_page_view` - For OTTs page viewed
- `signup_form_view` - Signup form displayed
- `signup_submit` - Signup form submitted
- `cta_click` - CTA button clicked
- `how_it_works_view` - How It Works section viewed
- `partnership_request` - OTT partnership form submitted

### Onboarding
- `quiz_start` - Onboarding quiz started
- `quiz_step_complete` - Quiz step completed
- `quiz_skip` - Quiz skipped
- `quiz_complete` - Quiz completed

### Swipe Feed
- `swipe` - Movie card swiped
- `card_view` - Movie card viewed

### Recommendations
- `recommendation_view` - Recommendation belt viewed
- `rec_click` - Recommendation clicked

### Search & Discovery
- `search` - Search performed
- `filter_apply` - Filter applied
- `movie_detail_view` - Movie detail modal opened
- `review_submit` - Review submitted

### Lists
- `add_to_list` - Movie added to list
- `mark_watched` - Movie marked as watched

### Profile
- `profile_view` - Profile page viewed
- `settings_change` - Settings changed

### Premium
- `premium_view` - Premium page viewed
- `subscribe_click` - Subscribe button clicked
- `subscription_success` - Subscription completed

### Notifications
- `push_notification_sent` - Push notification sent
- `push_notification_clicked` - Push notification clicked

### Ads
- `ad_impression` - Ad displayed
- `ad_click` - Ad clicked
- `adblocker_detected` - AdBlocker detected
- `adblocker_banner_view` - AdBlocker banner shown
- `adblocker_banner_dismiss` - AdBlocker banner dismissed
- `adblocker_banner_upgrade_click` - Upgrade clicked from AdBlocker banner

## Querying Data

Use Athena to query analytics data:

```sql
-- Page views by day
SELECT 
  DATE(timestamp) as date,
  COUNT(*) as views
FROM analytics_prod.events
WHERE project_id = 'proj_watchnext_web'
  AND event_name = 'landing_page_view'
GROUP BY DATE(timestamp)
ORDER BY date DESC;

-- Conversion funnel
SELECT 
  event_name,
  COUNT(*) as count
FROM analytics_prod.events
WHERE project_id = 'proj_watchnext_web'
  AND event_name IN ('landing_page_view', 'signup_form_view', 'signup_submit')
GROUP BY event_name;

-- CTA click-through rate
SELECT 
  properties.cta as cta_name,
  COUNT(*) as clicks
FROM analytics_prod.events
WHERE project_id = 'proj_watchnext_web'
  AND event_name = 'cta_click'
GROUP BY properties.cta
ORDER BY clicks DESC;
```

## Key Metrics

### Activation
- Signup completion rate
- Onboarding completion rate
- Time to first swipe

### Engagement
- Daily Active Users (DAU)
- Swipes per user per day
- Time per session
- Pages per session

### Retention
- D1, D7, D30 retention
- Churn rate

### Monetization
- Ad viewability (% without AdBlockers)
- Ad CTR
- Premium conversion rate
- AdBlocker → Premium conversion

### Content
- Most viewed movies
- Most swiped genres
- OTT platform popularity

## Performance

- Events are queued and flushed every 10 seconds
- Critical events (signup, subscription) flush immediately
- Failed events are re-queued automatically
- JWT token cached for 24 hours

## Privacy

- All events require user consent
- User IDs are optional
- Session IDs are generated client-side
- No PII stored in properties
