/**
 * Design System Tokens
 * Centralized design tokens for consistent styling across the app
 */

export const colors = {
  primary: '#FF5A5F',
  darkBg: '#0B0B0C',
  cardBg: '#16171A',
  mutedText: '#A1A1AA',
  success: '#22C55E',
  error: '#EF4444',
  white: '#FFFFFF',
  black: '#000000',
  adBg: '#1A1B1E',
  adBorder: '#2A2B2E',
} as const;

export const typography = {
  fontFamily: {
    primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  fontWeight: {
    normal: 400,
    bold: 700,
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '24px',
    '2xl': '32px',
    '3xl': '48px',
  },
} as const;

export const animation = {
  duration: {
    fast: '200ms',
    normal: '300ms',
    slow: '500ms',
    swipe: '800ms',
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
  },
} as const;

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
} as const;

export type Colors = typeof colors;
export type Typography = typeof typography;
export type Animation = typeof animation;
export type Spacing = typeof spacing;
