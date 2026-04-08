import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type MoodLevel = bigint;
export interface ReplySuggestions {
    suggestions: Array<string>;
    dmId: bigint;
}
export interface MoodCheckIn {
    id: bigint;
    userId: UserId;
    note: string;
    moodEmoji: string;
    timestamp: Timestamp;
    moodLevel: MoodLevel;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface WeeklySummary {
    weekEnd: Timestamp;
    averageMood: number;
    checkIns: Array<MoodCheckIn>;
    checkInCount: bigint;
    weekStart: Timestamp;
}
export type UserId = Principal;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface ChatMessage {
    id: bigint;
    content: string;
    userId: UserId;
    role: Variant_user_assistant;
    timestamp: Timestamp;
}
export interface DmEntry {
    id: bigint;
    status: DmStatus;
    userId: UserId;
    platform: Platform;
    messageText: string;
    timestamp: Timestamp;
    senderName: string;
}
export interface UserProfile {
    careStyle: CareStyle;
    name: string;
    createdAt: Timestamp;
}
export enum CareStyle {
    gentle = "gentle",
    motivating = "motivating",
    balanced = "balanced"
}
export enum DmStatus {
    pending = "pending",
    replied = "replied",
    archived = "archived"
}
export enum Platform {
    snapchat = "snapchat",
    instagram = "instagram"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_user_assistant {
    user = "user",
    assistant = "assistant"
}
export interface backendInterface {
    addDmEntry(platform: Platform, senderName: string, messageText: string): Promise<DmEntry>;
    addMoodCheckIn(moodLevel: MoodLevel, moodEmoji: string, note: string): Promise<MoodCheckIn>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    generateReplySuggestions(dmId: bigint): Promise<ReplySuggestions>;
    generateWellnessMessage(moodLevel: MoodLevel, moodEmoji: string): Promise<string>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getChatHistory(limit: bigint): Promise<Array<ChatMessage>>;
    getDmEntries(): Promise<Array<DmEntry>>;
    getMoodCheckIns(): Promise<Array<MoodCheckIn>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWeeklySummary(weekStart: Timestamp): Promise<WeeklySummary>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    sendChatMessage(content: string): Promise<ChatMessage>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    transformResponse(input: TransformationInput): Promise<TransformationOutput>;
    updateDmStatus(dmId: bigint, status: DmStatus): Promise<void>;
}
