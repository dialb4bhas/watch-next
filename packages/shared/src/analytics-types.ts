/**
 * Analytics Event Types for WatchNext
 */

export type AnalyticsEventName =
  // Landing & Marketing
  | 'landing_page_view'
  | 'for_you_page_view'
  | 'for_otts_page_view'
  | 'signup_form_view'
  | 'signup_submit'
  | 'cta_click'
  | 'how_it_works_view'
  | 'partnership_request'
  // Onboarding
  | 'quiz_start'
  | 'quiz_step_complete'
  | 'quiz_skip'
  | 'quiz_complete'
  // Swipe Feed
  | 'swipe'
  | 'card_view'
  // Recommendations
  | 'recommendation_view'
  | 'rec_click'
  // Search & Discovery
  | 'search'
  | 'filter_apply'
  | 'movie_detail_view'
  | 'review_submit'
  // Lists
  | 'add_to_list'
  | 'mark_watched'
  // Profile
  | 'profile_view'
  | 'settings_change'
  // Premium
  | 'premium_view'
  | 'subscribe_click'
  | 'subscription_success'
  // Notifications
  | 'push_notification_sent'
  | 'push_notification_clicked'
  // Ads
  | 'ad_impression'
  | 'ad_click'
  | 'adblocker_detected'
  | 'adblocker_banner_view'
  | 'adblocker_banner_dismiss'
  | 'adblocker_banner_upgrade_click';

export interface AnalyticsEvent {
  event_name: AnalyticsEventName;
  timestamp: string;
  platform: 'web' | 'mobile';
  user_id?: string;
  session_id: string;
  properties: Record<string, any>;
}

export interface AnalyticsConfig {
  projectId: string;
  apiKey: string;
  authEndpoint: string;
  ingestEndpoint: string;
  enabled: boolean;
}
