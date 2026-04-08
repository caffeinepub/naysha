import type { DmEntry, DmStatus } from "@/types";
import { useCallback, useState } from "react";

const STORAGE_KEY = "naysha_dms";

const SEED_DMS: DmEntry[] = [
  {
    id: "dm-1",
    platform: "instagram",
    senderHandle: "@riya.sharma",
    senderName: "Riya Sharma",
    messagePreview: "Hey! Kal ki party ke baare mein baat karni thi 🎉",
    suggestedReply: "Haan bilkul! Kal evening free hoon, detail share karo 😊",
    status: "pending",
    receivedAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: "dm-2",
    platform: "snapchat",
    senderHandle: "priya_k",
    senderName: "Priya K",
    messagePreview: "Tum kaise ho? Ek important cheez batani thi tumhe",
    suggestedReply: "Main theek hoon yaar! Kya hua? Bata jaldi 💕",
    status: "pending",
    receivedAt: Date.now() - 5 * 60 * 60 * 1000,
  },
  {
    id: "dm-3",
    platform: "whatsapp",
    senderHandle: "+91 98765 43210",
    senderName: "Neha Didi",
    messagePreview: "Beta, ghar kab aogi? Mummy pooch rahi hain",
    suggestedReply: "Didi, weekend pe aa jaungi pakka! Love you both 🤗",
    status: "replied",
    receivedAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
  {
    id: "dm-4",
    platform: "instagram",
    senderHandle: "@arjun.official",
    senderName: "Arjun",
    messagePreview: "Your post was so inspiring! How do you stay so positive?",
    suggestedReply: "Aww thank you so much! Positivity is a daily practice 🌸",
    status: "pending",
    receivedAt: Date.now() - 3 * 60 * 60 * 1000,
  },
  {
    id: "dm-5",
    platform: "twitter",
    senderHandle: "@tech_meera",
    senderName: "Meera",
    messagePreview: "Loved your thread on mental health. Can we collaborate?",
    suggestedReply:
      "That sounds wonderful! DM me your contact and let's chat 💫",
    status: "scheduled",
    receivedAt: Date.now() - 6 * 60 * 60 * 1000,
  },
];

function loadFromStorage(): DmEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DmEntry[]) : SEED_DMS;
  } catch {
    return SEED_DMS;
  }
}

function saveToStorage(items: DmEntry[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function useDmEntries() {
  const [entries, setEntries] = useState<DmEntry[]>(loadFromStorage);
  const [isLoading] = useState(false);

  const updateStatus = useCallback((id: string, status: DmStatus) => {
    setEntries((prev) => {
      const updated = prev.map((e) => (e.id === id ? { ...e, status } : e));
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const pendingCount = entries.filter((e) => e.status === "pending").length;

  return { entries, isLoading, updateStatus, pendingCount };
}
