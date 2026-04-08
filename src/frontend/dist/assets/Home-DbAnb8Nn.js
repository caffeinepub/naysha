import { r as reactExports, u as useUserProfile, j as jsxRuntimeExports, B as Button } from "./index-Cic1KMym.js";
import { m as motion, W as WarmCard, a as WarmCardHeader, b as WarmCardBody } from "./proxy-DRcf3jTg.js";
import { u as useMoodCheckIns } from "./useMoodCheckIns-De9T8PL2.js";
const STORAGE_KEY = "naysha_chat";
const SEED_MESSAGES = [
  {
    id: "msg-seed-1",
    role: "assistant",
    content: "Yaad rakhein, har choti jeet maayne rakhti hai. Aap bohot achha kar rahi hain! ⭐",
    timestamp: Date.now() - 6e4
  }
];
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : SEED_MESSAGES;
  } catch {
    return SEED_MESSAGES;
  }
}
function saveToStorage(msgs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs));
  } catch {
  }
}
function useChatHistory() {
  const [messages, setMessages] = reactExports.useState(loadFromStorage);
  const [isLoading] = reactExports.useState(false);
  const addMessage = reactExports.useCallback(
    (role, content) => {
      const msg = {
        id: `msg-${Date.now()}`,
        role,
        content,
        timestamp: Date.now()
      };
      setMessages((prev) => {
        const updated = [...prev, msg];
        saveToStorage(updated);
        return updated;
      });
      return msg;
    },
    []
  );
  const clearHistory = reactExports.useCallback(() => {
    setMessages([]);
    saveToStorage([]);
  }, []);
  return { messages, isLoading, addMessage, clearHistory };
}
const MOODS = [
  {
    label: "happy",
    emoji: "😊",
    nameEn: "Happy",
    nameHi: "Khush",
    affirmation: "Wah! Khushi bohot achhi cheez hai 🌸 Aaj ka din aur bhi sundar banaiye — apni energy logo ke saath share karo. Aap deserving hain har khushi ki! ✨"
  },
  {
    label: "calm",
    emoji: "😌",
    nameEn: "Calm",
    nameHi: "Shant",
    affirmation: "Shanti bahut powerful hoti hai 🕊️ Is calm energy ko pakad ke rakho. Aaj deep breaths lo aur apne aap ko appreciate karo — aap bahut accha kar rahi hain 💕"
  },
  {
    label: "sad",
    emoji: "😢",
    nameEn: "Sad",
    nameHi: "Udaas",
    affirmation: "Udaasi bhi ek emotion hai — feel karna zaroori hai 🌧️ Main hoon yahan aapke saath. Aaj apne aap ko thoda pyaar do, ek cup chai lo, aur yaad raho — yeh bhi guzar jaayega 🌈"
  },
  {
    label: "anxious",
    emoji: "😰",
    nameEn: "Anxious",
    nameHi: "Pareshaan",
    affirmation: "Pareshani feel hoti hai toh 4-7-8 breathing try karo: 4 sec saans lo, 7 sec roko, 8 sec mein chhodho 💨 Aap safe hain, sab theek ho jaayega. Main aapke saath hoon 💗"
  },
  {
    label: "tired",
    emoji: "😴",
    nameEn: "Tired",
    nameHi: "Thaka hua",
    affirmation: "Thakna normal hai — aap bahut mehnat kar rahi hain 🌙 Aaj apne aap ko rest dene ki permission do. Ek short nap ya 10 min ki quiet time magic karta hai ✨ Apna khayal rakho 🌸"
  }
];
const WELLNESS_TIPS = [
  {
    icon: "🧘",
    titleHi: "5 minute meditation karein",
    titleEn: "5-min meditation"
  },
  { icon: "💧", titleHi: "Paani peena na bhoolen", titleEn: "Stay hydrated" },
  {
    icon: "🌿",
    titleHi: "Thodi dair bahar jaayein",
    titleEn: "Take a walk outside"
  },
  {
    icon: "📖",
    titleHi: "Kuch naya seekhein aaj",
    titleEn: "Learn something new"
  }
];
const QUICK_REPLIES = [
  "Thanks, I needed to hear that.",
  "Naysha, focus kaise badhayein?",
  "Can we talk about anxiety?"
];
function getGreeting() {
  const hour = (/* @__PURE__ */ new Date()).getHours();
  if (hour < 12) return "Suprabhat";
  if (hour < 17) return "Namaste";
  return "Shubh Sham";
}
function Home() {
  const { profile } = useUserProfile();
  const { addCheckIn } = useMoodCheckIns();
  const { messages, addMessage } = useChatHistory();
  const [selectedMood, setSelectedMood] = reactExports.useState(null);
  const [moodSubmitted, setMoodSubmitted] = reactExports.useState(false);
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
    }, 2e3);
  }
  function handleQuickReply(text) {
    addMessage("user", text);
    setTimeout(() => {
      addMessage(
        "assistant",
        text.toLowerCase().includes("focus") ? "Focus badhane ke liye, ek kaam ek time pe karo. Pomodoro technique try karo — 25 min kaam, 5 min break 🌸" : text.toLowerCase().includes("anxiety") ? "Anxiety feel hoti hai toh 4-7-8 breathing try karo: 4 sec saans lo, 7 sec roko, 8 sec mein chodho. Aaram milega 💕" : "Bilkul! Main yahan hoon, kuch bhi share karo — no judgment, sirf pyaar 🌟"
      );
    }, 800);
  }
  const displayMessages = messages.slice(-4);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            getGreeting(),
            ","
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl font-bold text-foreground leading-tight", children: [
            profile.name,
            "! 🌸"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.1 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCard, { variant: "elevated", "data-ocid": "mood-checkin-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCardHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Apna haal bataiye?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "How are you feeling?" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WarmCardBody, { children: moodSubmitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl mb-1", children: "✨" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-primary", children: "Shukriya batane ke liye!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Thank you for sharing" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 justify-between mb-4", children: MOODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `mood-${m.label}`,
                onClick: () => setSelectedMood(m.label),
                className: `flex flex-col items-center gap-1 flex-1 py-2 px-1 rounded-xl transition-smooth ${selectedMood === m.label ? "bg-primary/15 border border-primary/40 shadow-warm" : "bg-muted/50 border border-transparent hover:bg-primary/8"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl leading-none", children: m.emoji }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium text-foreground leading-tight", children: m.nameEn })
                ]
              },
              m.label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleMoodSubmit,
                disabled: !selectedMood,
                "data-ocid": "mood-submit",
                className: "w-full rounded-xl bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 shadow-none font-semibold",
                variant: "outline",
                size: "sm",
                children: "Submit / Bhejna"
              }
            )
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.2 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCard, { "data-ocid": "chat-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCardHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Naysha ka sandesh" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "AI generated affirmation" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCardBody, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 mb-3", children: displayMessages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex ${msg.role === "user" ? "justify-end" : "justify-start items-start gap-2"}`,
                children: [
                  msg.role === "assistant" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-7 rounded-full gradient-warm flex items-center justify-center flex-shrink-0 shadow-warm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground text-[10px] font-bold", children: "N" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `max-w-[78%] px-3 py-2 rounded-2xl text-sm leading-snug ${msg.role === "assistant" ? "bg-primary/12 text-foreground border border-primary/20" : "bg-muted text-foreground border border-border"}`,
                      children: msg.content
                    }
                  )
                ]
              },
              msg.id
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5", children: QUICK_REPLIES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `quick-reply-${r.slice(0, 10).replace(/\s/g, "-").toLowerCase()}`,
                onClick: () => handleQuickReply(r),
                className: "text-left text-xs px-3 py-1.5 rounded-full border border-border bg-muted/40 hover:bg-primary/8 hover:border-primary/30 text-foreground transition-smooth",
                children: r
              },
              r
            )) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCard, { variant: "ghost", "data-ocid": "wellness-tips-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCardHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Aaj ke liye tips" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Today's wellness tips" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WarmCardBody, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: WELLNESS_TIPS.map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2.5 bg-card rounded-xl p-3 border border-border shadow-subtle",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-lg bg-secondary/20 flex items-center justify-center text-lg flex-shrink-0", children: tip.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground leading-snug", children: tip.titleHi })
              ]
            },
            tip.titleEn
          )) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "underline hover:text-primary transition-smooth",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] });
}
export {
  Home as default
};
