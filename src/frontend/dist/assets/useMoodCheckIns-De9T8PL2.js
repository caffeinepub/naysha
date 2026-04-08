import { r as reactExports } from "./index-Cic1KMym.js";
const STORAGE_KEY = "naysha_moods";
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveToStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
  }
}
function useMoodCheckIns() {
  const [checkIns, setCheckIns] = reactExports.useState(loadFromStorage);
  const [isLoading] = reactExports.useState(false);
  const addCheckIn = reactExports.useCallback((mood, note) => {
    const newEntry = {
      id: `mood-${Date.now()}`,
      mood,
      note,
      timestamp: Date.now()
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
export {
  useMoodCheckIns as u
};
