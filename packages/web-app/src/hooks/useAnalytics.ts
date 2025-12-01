/**
 * React hook for analytics tracking
 */

import { useEffect, useCallback } from 'react';
import { track } from '@watchnext/shared';
import type { AnalyticsEventName } from '@watchnext/shared';

export function usePageView(pageName: string) {
  useEffect(() => {
    track('landing_page_view', { page: pageName });
  }, [pageName]);
}

export function useAnalytics() {
  const trackEvent = useCallback(
    (eventName: AnalyticsEventName, properties?: Record<string, any>, userId?: string) => {
      track(eventName, properties, userId);
    },
    []
  );

  return { track: trackEvent };
}
