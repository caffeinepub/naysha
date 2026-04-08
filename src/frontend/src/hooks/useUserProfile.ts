import type { UserProfile } from "@/types";
import { useEffect, useState } from "react";

const STORAGE_KEY = "naysha_profile";

const DEFAULT_PROFILE: UserProfile = {
  id: "local-user",
  name: "Diya",
  avatarUrl: undefined,
  bio: "Apni zindagi ka khyal rakhna sikhna chahti hoon 🌸",
  createdAt: Date.now(),
};

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UserProfile) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  function updateProfile(updates: Partial<UserProfile>) {
    setIsLoading(true);
    const updated = { ...profile, ...updates };
    setProfile(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    setIsLoading(false);
  }

  return { profile, isLoading, updateProfile };
}
