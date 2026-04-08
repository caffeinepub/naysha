import type { backendInterface } from "../backend";
import { CareStyle, DmStatus, Platform, UserRole, Variant_user_assistant } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,

  addDmEntry: async (platform, senderName, messageText) => ({
    id: BigInt(99),
    platform,
    senderName,
    messageText,
    status: DmStatus.pending,
    userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
    timestamp: now,
  }),

  addMoodCheckIn: async (moodLevel, moodEmoji, note) => ({
    id: BigInt(99),
    moodLevel,
    moodEmoji,
    note,
    userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
    timestamp: now,
  }),

  assignCallerUserRole: async () => undefined,

  generateReplySuggestions: async (dmId) => ({
    dmId,
    suggestions: [
      "Haha sahi bol rahi ho! Kya chal raha hai aajkal? 😊",
      "Aww so cute! Aaj milte hain kya? ☕",
      "Theek hai yaar, baat karte hain baad mein!",
    ],
  }),

  generateWellnessMessage: async () =>
    "Aaj ka din acha raha! Apna khayal rakhna 💕",

  getCallerUserProfile: async () => ({
    name: "Priya",
    careStyle: CareStyle.gentle,
    createdAt: now,
  }),

  getCallerUserRole: async () => UserRole.user,

  getChatHistory: async () => [
    {
      id: BigInt(1),
      content: "Hi Naysha! Aaj kaisa din tha mera?",
      role: Variant_user_assistant.user,
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(120_000_000_000),
    },
    {
      id: BigInt(2),
      content:
        "Aaj ka din bahut accha laga! Tumne jo kuch share kiya, wo sunke dil khush ho gaya 💖 Kuch bhi ho, main yahan hoon tere liye!",
      role: Variant_user_assistant.assistant,
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(60_000_000_000),
    },
  ],

  getDmEntries: async () => [
    {
      id: BigInt(1),
      platform: Platform.instagram,
      senderName: "Rahul",
      messageText: "Hey! Kya kar rahi ho aajkal? 👀",
      status: DmStatus.pending,
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(3_600_000_000_000),
    },
    {
      id: BigInt(2),
      platform: Platform.snapchat,
      senderName: "Neha",
      messageText: "Aaj milogi kya? Chai peete hain!",
      status: DmStatus.replied,
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(7_200_000_000_000),
    },
    {
      id: BigInt(3),
      platform: Platform.instagram,
      senderName: "Aditya",
      messageText: "Wo photo bahut cute thi! 😍",
      status: DmStatus.pending,
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(10_800_000_000_000),
    },
  ],

  getMoodCheckIns: async () => [
    {
      id: BigInt(1),
      moodLevel: BigInt(8),
      moodEmoji: "😊",
      note: "Aaj bahut accha feel hua!",
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(86_400_000_000_000),
    },
    {
      id: BigInt(2),
      moodLevel: BigInt(5),
      moodEmoji: "😐",
      note: "Thakawat si lag rahi thi",
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(172_800_000_000_000),
    },
    {
      id: BigInt(3),
      moodLevel: BigInt(9),
      moodEmoji: "🌸",
      note: "Dil bilkul fresh tha!",
      userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
      timestamp: now - BigInt(259_200_000_000_000),
    },
  ],

  getUserProfile: async () => ({
    name: "Priya",
    careStyle: CareStyle.gentle,
    createdAt: now,
  }),

  getWeeklySummary: async (weekStart) => ({
    weekStart,
    weekEnd: weekStart + BigInt(7 * 24 * 3600) * BigInt(1_000_000_000),
    averageMood: 7.2,
    checkInCount: BigInt(5),
    checkIns: [
      {
        id: BigInt(1),
        moodLevel: BigInt(8),
        moodEmoji: "😊",
        note: "Acha din",
        userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
        timestamp: weekStart,
      },
    ],
  }),

  isCallerAdmin: async () => false,

  saveCallerUserProfile: async () => undefined,

  sendChatMessage: async (content) => ({
    id: BigInt(Math.floor(Math.random() * 1000)),
    content: "Main sun rahi hoon! 💕 Thoda aur batao?",
    role: Variant_user_assistant.assistant,
    userId: { _isPrincipal: true, _arr: new Uint8Array() } as any,
    timestamp: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  transform: async (input) => ({
    status: BigInt(200),
    body: input.response.body,
    headers: [],
  }),

  transformResponse: async (input) => ({
    status: BigInt(200),
    body: input.response.body,
    headers: [],
  }),

  updateDmStatus: async () => undefined,
};
