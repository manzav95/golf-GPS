import { create } from 'zustand';
import { mockUser } from '../mock/user';
import { User } from '../types/user';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  hasCompletedOnboarding: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => void;
  setOnboardingComplete: () => void;
  // Dev helper
  skipToApp: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  hasCompletedOnboarding: false,

  signIn: async (email: string, _password: string) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 800));
    set({
      user: { ...mockUser, email },
      isAuthenticated: true,
      isLoading: false,
      hasCompletedOnboarding: true,
    });
  },

  signUp: async (email: string, _password: string, displayName: string) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 800));
    set({
      user: { ...mockUser, email, displayName },
      isAuthenticated: true,
      isLoading: false,
      hasCompletedOnboarding: false,
    });
  },

  signOut: () => {
    set({ user: null, isAuthenticated: false, hasCompletedOnboarding: false });
  },

  setOnboardingComplete: () => {
    set({ hasCompletedOnboarding: true });
  },

  skipToApp: () => {
    set({
      user: mockUser,
      isAuthenticated: true,
      isLoading: false,
      hasCompletedOnboarding: true,
    });
  },
}));
