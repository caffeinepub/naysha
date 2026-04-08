// Naysha — shared domain types

export type Platform =
  | "instagram"
  | "snapchat"
  | "whatsapp"
  | "twitter"
  | "other";

export type DmStatus = "pending" | "replied" | "ignored" | "scheduled";

export type MoodLabel =
  | "happy"
  | "calm"
  | "sad"
  | "anxious"
  | "tired"
  | "excited"
  | "grateful";

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  createdAt: number;
}

export interface MoodCheckIn {
  id: string;
  mood: MoodLabel;
  note?: string;
  timestamp: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface DmEntry {
  id: string;
  platform: Platform;
  senderHandle: string;
  senderName?: string;
  senderAvatarUrl?: string;
  messagePreview: string;
  suggestedReply?: string;
  status: DmStatus;
  receivedAt: number;
}

export interface WellnessTip {
  id: string;
  icon: string;
  titleHi: string; // Hindi / Hinglish label
  titleEn: string; // English label
}
