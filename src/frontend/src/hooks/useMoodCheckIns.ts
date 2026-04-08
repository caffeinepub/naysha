import type { MoodCheckIn, MoodLabel } from "@/types";
import { useCallback, useState } from "react";

const STORAGE_KEY = "naysha_moods";

function loadFromStorage(): MoodCheckIn[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MoodCheckIn[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(items: MoodCheckIn[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function useMoodCheckIns() {
  const [checkIns, setCheckIns] = useState<MoodCheckIn[]>(loadFromStorage);
  const [isLoading] = useState(false);

  const addCheckIn = useCallback((mood: MoodLabel, note?: string) => {
    const newEntry: MoodCheckIn = {
      id: `mood-${Date.now()}`,
      mood,
      note,
      timestamp: Date.now(),
    };
    setCheckIns((prev) => {
      const updated = [newEntry, ...prev];
      saveToStorage(updated);
      return updated;
    });
    return newEntry;
  }, []);

  const recentCheckIns = checkIns.slice(0, 14);

  return { checkIns, recentCheckIns, isLoading, addCheckIn };
}
