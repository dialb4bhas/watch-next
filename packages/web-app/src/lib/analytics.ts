/**
 * Analytics initialization for web-app
 */

import { initAnalytics } from '@watchnext/shared';

const config = {
  projectId: import.meta.env.VITE_ANALYTICS_PROJECT_ID || 'proj_watchnext_web',
  apiKey: import.meta.env.VITE_ANALYTICS_API_KEY || '',
  authEndpoint: import.meta.env.VITE_ANALYTICS_AUTH_ENDPOINT || 'https://api.analytics.example.com/auth/token',
  ingestEndpoint: import.meta.env.VITE_ANALYTICS_INGEST_ENDPOINT || 'https://api.analytics.example.com/v1/event',
  enabled: import.meta.env.VITE_ANALYTICS_ENABLED !== 'false',
};

export const analytics = initAnalytics(config);
