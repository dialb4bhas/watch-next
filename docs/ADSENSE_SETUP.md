# Google AdSense Setup Guide

## Step 1: Apply for AdSense

1. Go to [google.com/adsense](https://www.google.com/adsense)
2. Sign in with Google account
3. Click "Get Started"
4. Enter website URL: `watchnext.co.in`
5. Submit application

**Approval Time:** 1-2 weeks

## Step 2: Add Site to AdSense

Once approved:

1. Go to AdSense dashboard
2. Click "Sites" → "Add Site"
3. Enter: `watchnext.co.in`
4. Copy the AdSense code snippet

## Step 3: Get Publisher ID

1. In AdSense dashboard, go to "Account" → "Account Information"
2. Copy your Publisher ID (format: `ca-pub-XXXXXXXXXXXXXXXX`)

## Step 4: Create Ad Units

Create 5 ad units for different placements:

### 1. Recommendations Belt Ad
- **Type:** Display ad
- **Size:** Responsive
- **Name:** `watchnext-recs-belt`

### 2. Search Results Ad
- **Type:** In-feed ad
- **Size:** Responsive
- **Name:** `watchnext-search-results`

### 3. Movie Detail Modal Ad
- **Type:** Display ad
- **Size:** 320x50 or 300x250
- **Name:** `watchnext-movie-detail`

### 4. Profile Sidebar Ad
- **Type:** Display ad
- **Size:** 160x600 or 300x600
- **Name:** `watchnext-profile-sidebar`

### 5. Landing Footer Ad
- **Type:** Display ad
- **Size:** 728x90 or responsive
- **Name:** `watchnext-landing-footer`

For each ad unit, copy the **Ad Slot ID** (format: `1234567890`).

## Step 5: Configure Environment

Update `packages/web-app/.env.local`:

```bash
VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
VITE_ADSENSE_ENABLED=true
```

## Step 6: Add AdSense Script to HTML

The AdSense script is loaded automatically by the `AdSlot` component, but you can also add it to `index.html` for faster loading:

```html
<head>
  <!-- Other meta tags -->
  
  <!-- Google AdSense -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
     crossorigin="anonymous"></script>
</head>
```

## Step 7: Use Ad Components

### Basic Usage

```tsx
import AdSlot from '@/components/AdSlot';

function MyPage() {
  return (
    <div>
      <h1>Content</h1>
      
      {/* Horizontal ad */}
      <AdSlot slot="1234567890" format="horizontal" />
      
      {/* More content */}
    </div>
  );
}
```

### Ad Placements

**Recommendations Page:**
```tsx
<div className="space-y-8">
  <RecommendationBelt title="Your Daily Picks" />
  <RecommendationBelt title="Trending Now" />
  <RecommendationBelt title="Because You Liked..." />
  
  {/* Native ad belt */}
  <AdSlot slot="1234567890" format="responsive" className="my-8" />
  
  <RecommendationBelt title="Tamil Picks" />
</div>
```

**Search Results:**
```tsx
<div className="grid grid-cols-3 gap-4">
  {movies.map((movie, i) => (
    <>
      <MovieCard key={movie.id} movie={movie} />
      
      {/* Ad after every 10 results */}
      {(i + 1) % 10 === 0 && (
        <AdSlot slot="1234567890" format="rectangle" />
      )}
    </>
  ))}
</div>
```

**Movie Detail Modal:**
```tsx
<Modal>
  <MoviePoster />
  <MovieInfo />
  <OTTChips />
  
  {/* Bottom banner */}
  <AdSlot slot="1234567890" format="horizontal" className="mt-6" />
  
  <Reviews />
</Modal>
```

## Ad-Free Zones

Never show ads in these areas:
- Onboarding quiz
- Swipe feed
- Login/signup pages
- Payment pages

The `AdSlot` component automatically checks for premium status and hides ads.

## AdBlocker Detection

The app automatically detects AdBlockers and shows a friendly banner:

**Features:**
- Non-intrusive detection
- Gentle messaging
- Dismissible (max 3 times)
- Encourages premium upgrade
- Analytics tracking

**Customize Banner:**
Edit `packages/web-app/src/components/AdBlockerBanner.tsx`

## Testing

### Test Ads Locally

1. Set `VITE_ADSENSE_ENABLED=true`
2. Use test ad unit IDs from AdSense
3. Run: `pnpm dev`
4. Check browser console for errors

### Test AdBlocker Detection

1. Install uBlock Origin or AdBlock Plus
2. Visit your site
3. Should see AdBlocker banner
4. Dismiss and verify counter works

### Verify Analytics

Check that these events fire:
- `ad_impression` - When ad loads
- `ad_click` - When ad is clicked
- `adblocker_detected` - When AdBlocker detected
- `adblocker_banner_view` - When banner shown
- `adblocker_banner_dismiss` - When banner dismissed
- `adblocker_banner_upgrade_click` - When upgrade clicked

## Revenue Tracking

### In AdSense Dashboard

1. Go to "Reports"
2. View metrics:
   - Page views
   - Ad impressions
   - Clicks
   - CTR (Click-Through Rate)
   - CPC (Cost Per Click)
   - Earnings

### In Analytics (Athena)

```sql
-- Ad impressions by page
SELECT 
  properties.page as page,
  COUNT(*) as impressions
FROM analytics_prod.events
WHERE project_id = 'proj_watchnext_web'
  AND event_name = 'ad_impression'
GROUP BY properties.page
ORDER BY impressions DESC;

-- AdBlocker rate
SELECT 
  COUNT(CASE WHEN event_name = 'adblocker_detected' THEN 1 END) as blocked,
  COUNT(CASE WHEN event_name = 'ad_impression' THEN 1 END) as shown,
  ROUND(100.0 * COUNT(CASE WHEN event_name = 'adblocker_detected' THEN 1 END) / 
    (COUNT(CASE WHEN event_name = 'adblocker_detected' THEN 1 END) + 
     COUNT(CASE WHEN event_name = 'ad_impression' THEN 1 END)), 2) as block_rate
FROM analytics_prod.events
WHERE project_id = 'proj_watchnext_web';

-- AdBlocker → Premium conversion
SELECT 
  COUNT(DISTINCT CASE WHEN event_name = 'adblocker_detected' THEN user_id END) as adblocker_users,
  COUNT(DISTINCT CASE WHEN event_name = 'subscription_success' THEN user_id END) as premium_users,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN event_name = 'subscription_success' THEN user_id END) / 
    COUNT(DISTINCT CASE WHEN event_name = 'adblocker_detected' THEN user_id END), 2) as conversion_rate
FROM analytics_prod.events
WHERE project_id = 'proj_watchnext_web';
```

## Best Practices

### Ad Placement
- ✅ Between content (native style)
- ✅ After user action (scroll, search)
- ✅ Responsive sizing
- ❌ Above the fold (annoying)
- ❌ Popup/interstitial (against policy)
- ❌ Too many ads (hurts UX)

### Ad Styling
- Match dark theme
- Use subtle borders
- Blend with UI
- Label as "Sponsored"

### Performance
- Lazy load ads (viewport-based)
- Async script loading
- Minimize ad count per page
- Monitor page speed

## Troubleshooting

### Ads not showing
- Verify AdSense account is approved
- Check ad unit IDs are correct
- Ensure `VITE_ADSENSE_ENABLED=true`
- Check browser console for errors
- Wait 24-48h after setup (AdSense needs time)

### "AdSense account not approved"
- Ensure site has sufficient content
- Add privacy policy page
- Add about page
- Wait for manual review (1-2 weeks)

### Low earnings
- Increase traffic (SEO, marketing)
- Optimize ad placements (A/B test)
- Improve CTR (better ad positions)
- Target high-CPC keywords

### Policy violations
- Never click own ads
- Don't encourage clicks
- Don't place ads on prohibited content
- Follow AdSense policies strictly

## Revenue Projections

Based on Indian traffic:

| MAU | Page Views | Ad Impressions | CPM | Monthly Revenue |
|-----|------------|----------------|-----|-----------------|
| 1K | 50K | 30K (60% viewable) | $3 | $90 |
| 10K | 500K | 300K | $3 | $900 |
| 50K | 2.5M | 1.5M | $3 | $4,500 |

**Note:** Actual revenue varies based on:
- Content niche
- User geography
- Ad placement
- CTR (0.5-2% typical)
- CPC ($0.10-$1.00 for India)

## Next Steps

1. Apply for AdSense (do this now - takes 1-2 weeks)
2. While waiting, implement ad slots
3. Test with test ad units
4. Once approved, replace with real ad units
5. Monitor revenue and optimize placements
