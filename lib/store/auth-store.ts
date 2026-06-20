"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { demoUsers } from "@/lib/demo-users";
import type { UserPreferences, UserProfile } from "@/lib/types";

type AuthView = "sign-in" | "sign-up" | "onboarding";

type AuthState = {
  user: UserProfile | null;
  isOpen: boolean;
  view: AuthView;
  onboardingDraft: UserPreferences;
  openAuth: (view?: AuthView) => void;
  closeAuth: () => void;
  setView: (view: AuthView) => void;
  signInWithDemo: (userId: string) => void;
  signIn: (email: string, password: string) => boolean;
  signUp: (input: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => boolean;
  setOnboardingDraft: (patch: Partial<UserPreferences>) => void;
  completeOnboarding: () => void;
  signOut: () => void;
};

function createUserId() {
  return `user-${Date.now().toString(36)}`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isOpen: false,
      view: "sign-in",
      onboardingDraft: { categories: [], size: undefined },

      openAuth: (view = "sign-in") => set({ isOpen: true, view }),
      closeAuth: () => set({ isOpen: false }),
      setView: (view) => set({ view }),

      signInWithDemo: (userId) => {
        const demo = demoUsers.find((u) => u.id === userId);
        if (!demo) return;
        set({ user: demo, isOpen: false, view: "sign-in" });
      },

      signIn: (email, _password) => {
        const normalized = email.trim().toLowerCase();
        const demo = demoUsers.find(
          (u) => u.email.toLowerCase() === normalized,
        );
        if (demo) {
          set({ user: demo, isOpen: false, view: "sign-in" });
          return true;
        }

        const { user } = get();
        if (user && user.email.toLowerCase() === normalized) {
          set({ user: { ...user, onboardingComplete: true }, isOpen: false });
          return true;
        }

        return false;
      },

      signUp: ({ firstName, lastName, email, password }) => {
        if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
          return false;
        }

        const newUser: UserProfile = {
          id: createUserId(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          onboardingComplete: false,
          memberSince: new Date().toISOString().slice(0, 10),
        };

        set({
          user: newUser,
          view: "onboarding",
          onboardingDraft: { categories: [], size: undefined },
        });
        return true;
      },

      setOnboardingDraft: (patch) =>
        set((state) => ({
          onboardingDraft: { ...state.onboardingDraft, ...patch },
        })),

      completeOnboarding: () => {
        const { user, onboardingDraft } = get();
        if (!user) return;
        set({
          user: {
            ...user,
            onboardingComplete: true,
            preferences: onboardingDraft,
          },
          isOpen: false,
          view: "sign-in",
        });
      },

      signOut: () =>
        set({
          user: null,
          view: "sign-in",
          onboardingDraft: { categories: [], size: undefined },
        }),
    }),
    {
      name: "stride-auth",
      partialize: (state) => ({ user: state.user }),
    },
  ),
);
