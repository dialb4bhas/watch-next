/**
 * Zod Schemas for Data Validation
 */

import { z } from 'zod';

// Movie Schema
export const MovieSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  year: z.number().int().min(1900).max(2100),
  type: z.enum(['movie', 'series']),
  language: z.enum(['tamil', 'telugu', 'malayalam', 'kannada', 'hindi']),
  genres: z.array(z.string()).min(1),
  tags: z.array(z.string()),
  posterURL: z.string().url(),
  shortDescription: z.string().max(140),
  ottFlags: z.object({
    netflix: z.boolean(),
    prime: z.boolean(),
    hotstar: z.boolean(),
    jio: z.boolean(),
    aha: z.boolean(),
    zee5: z.boolean(),
    sonyliv: z.boolean(),
    sunnxt: z.boolean(),
  }),
  imdbId: z.string().optional(),
  tmdbId: z.string().optional(),
});

export type Movie = z.infer<typeof MovieSchema>;

// User Profile Schema
export const UserProfileSchema = z.object({
  userId: z.string(),
  email: z.string().email(),
  languages: z.array(z.enum(['tamil', 'telugu', 'malayalam', 'kannada', 'hindi'])),
  isPremium: z.boolean().default(false),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type UserProfile = z.infer<typeof UserProfileSchema>;

// Onboarding Schema
export const OnboardingSchema = z.object({
  userId: z.string(),
  completed: z.boolean(),
  languages: z.array(z.string()),
  vibes: z.array(z.string()),
  moodPreferences: z.record(z.string()),
  onboardingScore: z.record(z.number()),
  completedAt: z.string().datetime().optional(),
});

export type Onboarding = z.infer<typeof OnboardingSchema>;

// Swipe Action Schema
export const SwipeActionSchema = z.object({
  userId: z.string(),
  movieId: z.string(),
  action: z.enum(['like', 'dislike', 'ask_later', 'skip']),
  timestamp: z.string().datetime(),
  context: z.object({
    positionInFeed: z.number(),
    sessionId: z.string(),
  }),
});

export type SwipeAction = z.infer<typeof SwipeActionSchema>;

// Analytics Event Schema
export const AnalyticsEventSchema = z.object({
  eventName: z.string(),
  timestamp: z.string().datetime(),
  platform: z.enum(['web', 'mobile']),
  userId: z.string().optional(),
  sessionId: z.string(),
  properties: z.record(z.any()),
});

export type AnalyticsEvent = z.infer<typeof AnalyticsEventSchema>;
