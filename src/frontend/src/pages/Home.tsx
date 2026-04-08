import { WarmCard, WarmCardBody, WarmCardHeader } from "@/components/WarmCard";
import { Button } from "@/components/ui/button";
import { useChatHistory } from "@/hooks/useChatHistory";
import { useMoodCheckIns } from "@/hooks/useMoodCheckIns";
import { useUserProfile } from "@/hooks/useUserProfile";
import type { MoodLabel } from "@/types";
import { motion } from "motion/react";
import { useState } from "react";

const MOODS: {
  label: MoodLabel;
  emoji: string;
  nameEn: string;
  nameHi: string;
  affirmation: string;
}[] = [
  {
    label: "happy",
    emoji: "😊",
    nameEn: "Happy",
    nameHi: "Khush",
    affirmation:
      "Wah! Khushi bohot achhi cheez hai 🌸 Aaj ka din aur bhi sundar banaiye — apni energy logo ke saath share karo. Aap deserving hain har khushi ki! ✨",
  },
  {
    label: "calm",
    emoji: "😌",
    nameEn: "Calm",
    nameHi: "Shant",
    affirmation:
      "Shanti bahut powerful hoti hai 🕊️ Is calm energy ko pakad ke rakho. Aaj deep breaths lo aur apne aap ko appreciate karo — aap bahut accha kar rahi hain 💕",
  },
  {
    label: "sad",
    emoji: "😢",
    nameEn: "Sad",
    nameHi: "Udaas",
    affirmation:
      "Udaasi bhi ek emotion hai — feel karna zaroori hai 🌧️ Main hoon yahan aapke saath. Aaj apne aap ko thoda pyaar do, ek cup chai lo, aur yaad raho — yeh bhi guzar jaayega 🌈",
  },
  {
    label: "anxious",
    emoji: "😰",
    nameEn: "Anxious",
    nameHi: "Pareshaan",
    affirmation:
      "Pareshani feel hoti hai toh 4-7-8 breathing try karo: 4 sec saans lo, 7 sec roko, 8 sec mein chhodho 💨 Aap safe hain, sab theek ho jaayega. Main aapke saath hoon 💗",
  },
  {
    label: "tired",
    emoji: "😴",
    nameEn: "Tired",
    nameHi: "Thaka hua",
    affirmation:
      "Thakna normal hai — aap bahut mehnat kar rahi hain 🌙 Aaj apne aap ko rest dene ki permission do. Ek short nap ya 10 min ki quiet time magic karta hai ✨ Apna khayal rakho 🌸",
  },
];

const WELLNESS_TIPS = [
  {
    icon: "🧘",
    titleHi: "5 minute meditation karein",
    titleEn: "5-min meditation",
  },
  { icon: "💧", titleHi: "Paani peena na bhoolen", titleEn: "Stay hydrated" },
  {
    icon: "🌿",
    titleHi: "Thodi dair bahar jaayein",
    titleEn: "Take a walk outside",
  },
  {
    icon: "📖",
    titleHi: "Kuch naya seekhein aaj",
    titleEn: "Learn something new",
  },
];

const QUICK_REPLIES = [
  "Thanks, I needed to hear that.",
  "Naysha, focus kaise badhayein?",
  "Can we talk about anxiety?",
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Suprabhat";
  if (hour < 17) return "Namaste";
  return "Shubh Sham";
}

export default function Home() {
  const { profile } = useUserProfile();
  const { addCheckIn } = useMoodCheckIns();
  const { messages, addMessage } = useChatHistory();
  const [selectedMood, setSelectedMood] = useState<MoodLabel | null>(null);
  const [moodSubmitted, setMoodSubmitted] = useState(false);

  function handleMoodSubmit() {
    if (!selectedMood) return;
    addCheckIn(selectedMood);
    const moodData = MOODS.find((m) => m.label === selectedMood);
    if (moodData) {
      setTimeout(() => {
        addMessage("assistant", moodData.affirmation);
      }, 600);
    }
    setMoodSubmitted(true);
    setTimeout(() => {
      setMoodSubmitted(false);
      setSelectedMood(null);
    }, 2000);
  }

  function handleQuickReply(text: string) {
    addMessage("user", text);
    setTimeout(() => {
      addMessage(
        "assistant",
        text.toLowerCase().includes("focus")
          ? "Focus badhane ke liye, ek kaam ek time pe karo. Pomodoro technique try karo — 25 min kaam, 5 min break 🌸"
          : text.toLowerCase().includes("anxiety")
            ? "Anxiety feel hoti hai toh 4-7-8 breathing try karo: 4 sec saans lo, 7 sec roko, 8 sec mein chodho. Aaram milega 💕"
            : "Bilkul! Main yahan hoon, kuch bhi share karo — no judgment, sirf pyaar 🌟",
      );
    }, 800);
  }

  const displayMessages = messages.slice(-4);

  return (
    <div className="px-4 py-5 space-y-4">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-sm text-muted-foreground">{getGreeting()},</p>
        <h1 className="font-display text-3xl font-bold text-foreground leading-tight">
          {profile.name}! 🌸
        </h1>
      </motion.div>

      {/* Mood Check-In */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <WarmCard variant="elevated" data-ocid="mood-checkin-card">
          <WarmCardHeader>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Apna haal bataiye?
            </h2>
            <p className="text-sm text-muted-foreground">
              How are you feeling?
            </p>
          </WarmCardHeader>
          <WarmCardBody>
            {moodSubmitted ? (
              <div className="text-center py-4">
                <p className="text-2xl mb-1">✨</p>
                <p className="text-sm font-medium text-primary">
                  Shukriya batane ke liye!
                </p>
                <p className="text-xs text-muted-foreground">
                  Thank you for sharing
                </p>
              </div>
            ) : (
              <>
                <div className="flex gap-2 justify-between mb-4">
                  {MOODS.map((m) => (
                    <button
                      key={m.label}
                      type="button"
                      data-ocid={`mood-${m.label}`}
                      onClick={() => setSelectedMood(m.label)}
                      className={`flex flex-col items-center gap-1 flex-1 py-2 px-1 rounded-xl transition-smooth ${
                        selectedMood === m.label
                          ? "bg-primary/15 border border-primary/40 shadow-warm"
                          : "bg-muted/50 border border-transparent hover:bg-primary/8"
                      }`}
                    >
                      <span className="text-2xl leading-none">{m.emoji}</span>
                      <span className="text-[10px] font-medium text-foreground leading-tight">
                        {m.nameEn}
                      </span>
                    </button>
                  ))}
                </div>
                <Button
                  onClick={handleMoodSubmit}
                  disabled={!selectedMood}
                  data-ocid="mood-submit"
                  className="w-full rounded-xl bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 shadow-none font-semibold"
                  variant="outline"
                  size="sm"
                >
                  Submit / Bhejna
                </Button>
              </>
            )}
          </WarmCardBody>
        </WarmCard>
      </motion.div>

      {/* AI Affirmation / Chat */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <WarmCard data-ocid="chat-card">
          <WarmCardHeader>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Naysha ka sandesh
            </h2>
            <p className="text-xs text-muted-foreground">
              AI generated affirmation
            </p>
          </WarmCardHeader>
          <WarmCardBody>
            <div className="space-y-2 mb-3">
              {displayMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start items-start gap-2"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="size-7 rounded-full gradient-warm flex items-center justify-center flex-shrink-0 shadow-warm">
                      <span className="text-primary-foreground text-[10px] font-bold">
                        N
                      </span>
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-3 py-2 rounded-2xl text-sm leading-snug ${
                      msg.role === "assistant"
                        ? "bg-primary/12 text-foreground border border-primary/20"
                        : "bg-muted text-foreground border border-border"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
            {/* Quick replies */}
            <div className="flex flex-col gap-1.5">
              {QUICK_REPLIES.map((r) => (
                <button
                  key={r}
                  type="button"
                  data-ocid={`quick-reply-${r.slice(0, 10).replace(/\s/g, "-").toLowerCase()}`}
                  onClick={() => handleQuickReply(r)}
                  className="text-left text-xs px-3 py-1.5 rounded-full border border-border bg-muted/40 hover:bg-primary/8 hover:border-primary/30 text-foreground transition-smooth"
                >
                  {r}
                </button>
              ))}
            </div>
          </WarmCardBody>
        </WarmCard>
      </motion.div>

      {/* Aaj ke tips */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <WarmCard variant="ghost" data-ocid="wellness-tips-card">
          <WarmCardHeader>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Aaj ke liye tips
            </h2>
            <p className="text-xs text-muted-foreground">
              Today's wellness tips
            </p>
          </WarmCardHeader>
          <WarmCardBody>
            <div className="grid grid-cols-2 gap-2">
              {WELLNESS_TIPS.map((tip) => (
                <div
                  key={tip.titleEn}
                  className="flex items-start gap-2.5 bg-card rounded-xl p-3 border border-border shadow-subtle"
                >
                  <div className="size-9 rounded-lg bg-secondary/20 flex items-center justify-center text-lg flex-shrink-0">
                    {tip.icon}
                  </div>
                  <p className="text-xs font-medium text-foreground leading-snug">
                    {tip.titleHi}
                  </p>
                </div>
              ))}
            </div>
          </WarmCardBody>
        </WarmCard>
      </motion.div>

      {/* Footer credit */}
      <div className="text-center py-2">
        <p className="text-[10px] text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-primary transition-smooth"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
