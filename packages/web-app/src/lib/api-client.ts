const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export interface WaitlistRequest {
  email: string;
  languages: string[];
  genres?: string[];
}

export interface PartnershipRequest {
  name: string;
  email: string;
  company: string;
  message?: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export const apiClient = {
  async joinWaitlist(data: WaitlistRequest) {
    const response = await fetch(`${API_BASE}/waitlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to join waitlist');
    }
    return response.json();
  },

  async requestPartnership(data: PartnershipRequest) {
    const response = await fetch(`${API_BASE}/partnership`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to submit partnership request');
    }
    return response.json();
  },

  async signup(data: AuthRequest) {
    const response = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Signup failed');
    }
    return response.json();
  },

  async login(data: AuthRequest) {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }
    return response.json();
  },

  async saveOnboarding(data: { userId: string; languages: string[]; vibes: string[]; moodAnswers: Record<number, string> }) {
    const response = await fetch(`${API_BASE}/profile/onboarding`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to save onboarding');
    }
    return response.json();
  },

  async getOnboarding(userId: string) {
    const response = await fetch(`${API_BASE}/profile/onboarding/${userId}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get onboarding');
    }
    return response.json();
  },

  async updateOnboarding(data: { userId: string; languages: string[]; vibes: string[]; moodAnswers: Record<number, string> }) {
    const response = await fetch(`${API_BASE}/profile/onboarding`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update onboarding');
    }
    return response.json();
  },

  async getFeed(limit = 20) {
    const response = await fetch(`${API_BASE}/feed?limit=${limit}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch feed');
    }
    return response.json();
  },

  async saveSwipe(data: { userId: string; movieId: string; action: string }) {
    const response = await fetch(`${API_BASE}/swipe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to save swipe');
    }
    return response.json();
  },
};
