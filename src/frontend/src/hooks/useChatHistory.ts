import type { ChatMessage } from "@/types";
import { useCallback, useState } from "react";

const STORAGE_KEY = "naysha_chat";

const SEED_MESSAGES: ChatMessage[] = [
  {
    id: "msg-seed-1",
    role: "assistant",
    content:
      "Yaad rakhein, har choti jeet maayne rakhti hai. Aap bohot achha kar rahi hain! ⭐",
    timestamp: Date.now() - 60_000,
  },
];

function loadFromStorage(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ChatMessage[]) : SEED_MESSAGES;
  } catch {
    return SEED_MESSAGES;
  }
}

function saveToStorage(msgs: ChatMessage[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs));
  } catch {
    // ignore
  }
}

export function useChatHistory() {
  const [messages, setMessages] = useState<ChatMessage[]>(loadFromStorage);
  const [isLoading] = useState(false);

  const addMessage = useCallback(
    (role: "user" | "assistant", content: string) => {
      const msg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role,
        content,
        timestamp: Date.now(),
      };
      setMessages((prev) => {
        const updated = [...prev, msg];
        saveToStorage(updated);
        return updated;
      });
      return msg;
    },
    [],
  );

  const clearHistory = useCallback(() => {
    setMessages([]);
    saveToStorage([]);
  }, []);

  return { messages, isLoading, addMessage, clearHistory };
}
