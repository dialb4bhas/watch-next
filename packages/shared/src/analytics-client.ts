/**
 * Analytics Client for WatchNext
 * Integrates with existing analytics framework
 */

import type { AnalyticsEvent, AnalyticsConfig, AnalyticsEventName } from './analytics-types';

class AnalyticsClient {
  private config: AnalyticsConfig;
  private token: string | null = null;
  private sessionId: string;
  private eventQueue: AnalyticsEvent[] = [];
  private flushInterval: NodeJS.Timeout | null = null;

  constructor(config: AnalyticsConfig) {
    this.config = config;
    this.sessionId = this.generateSessionId();
    
    if (config.enabled) {
      this.initialize();
    }
  }

  private async initialize() {
    await this.getToken();
    this.startFlushInterval();
  }

  private generateSessionId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private async getToken(): Promise<string> {
    if (this.token) return this.token;

    try {
      const response = await fetch(this.config.authEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_id: this.config.projectId,
          api_key: this.config.apiKey,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get analytics token');
      }

      const data = await response.json();
      this.token = data.token;
      
      // Refresh token before expiry (24h - 1h buffer)
      setTimeout(() => {
        this.token = null;
        this.getToken();
      }, 23 * 60 * 60 * 1000);

      return this.token;
    } catch (error) {
      console.error('Analytics auth error:', error);
      throw error;
    }
  }

  private startFlushInterval() {
    // Flush events every 10 seconds
    this.flushInterval = setInterval(() => {
      this.flush();
    }, 10000);
  }

  async track(
    eventName: AnalyticsEventName,
    properties: Record<string, any> = {},
    userId?: string
  ) {
    if (!this.config.enabled) return;

    const event: AnalyticsEvent = {
      event_name: eventName,
      timestamp: new Date().toISOString(),
      platform: 'web',
      user_id: userId,
      session_id: this.sessionId,
      properties,
    };

    this.eventQueue.push(event);

    // Flush immediately for critical events
    if (this.isCriticalEvent(eventName)) {
      await this.flush();
    }
  }

  private isCriticalEvent(eventName: AnalyticsEventName): boolean {
    return [
      'signup_submit',
      'subscription_success',
      'partnership_request',
    ].includes(eventName);
  }

  async flush() {
    if (this.eventQueue.length === 0) return;

    const events = [...this.eventQueue];
    this.eventQueue = [];

    try {
      const token = await this.getToken();

      const response = await fetch(this.config.ingestEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'X-Project-ID': this.config.projectId,
        },
        body: JSON.stringify({
          consent_granted: true,
          events,
        }),
      });

      if (!response.ok) {
        // Re-queue events on failure
        this.eventQueue.unshift(...events);
        console.error('Analytics ingestion failed:', response.statusText);
      }
    } catch (error) {
      // Re-queue events on error
      this.eventQueue.unshift(...events);
      console.error('Analytics error:', error);
    }
  }

  destroy() {
    if (this.flushInterval) {
      clearInterval(this.flushInterval);
    }
    this.flush();
  }
}

// Singleton instance
let analyticsInstance: AnalyticsClient | null = null;

export function initAnalytics(config: AnalyticsConfig) {
  if (analyticsInstance) {
    analyticsInstance.destroy();
  }
  analyticsInstance = new AnalyticsClient(config);
  return analyticsInstance;
}

export function getAnalytics(): AnalyticsClient | null {
  return analyticsInstance;
}

export function track(
  eventName: AnalyticsEventName,
  properties?: Record<string, any>,
  userId?: string
) {
  if (!analyticsInstance) {
    console.warn('Analytics not initialized. Event not tracked:', eventName);
    return Promise.resolve();
  }
  return analyticsInstance.track(eventName, properties, userId);
}
