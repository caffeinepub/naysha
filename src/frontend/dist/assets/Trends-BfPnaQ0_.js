import { j as jsxRuntimeExports, T as TrendingUp } from "./index-Cic1KMym.js";
import { m as motion, W as WarmCard, a as WarmCardHeader, b as WarmCardBody } from "./proxy-DRcf3jTg.js";
import { E as EmptyState } from "./EmptyState-BYW5a4sh.js";
import { u as useMoodCheckIns } from "./useMoodCheckIns-De9T8PL2.js";
const MOOD_META = {
  happy: { emoji: "😊", barClass: "bg-primary", bgClass: "bg-primary/15" },
  calm: { emoji: "😌", barClass: "bg-secondary", bgClass: "bg-secondary/25" },
  sad: { emoji: "😢", barClass: "bg-muted-foreground/50", bgClass: "bg-muted" },
  anxious: {
    emoji: "😰",
    barClass: "bg-destructive/60",
    bgClass: "bg-destructive/15"
  },
  tired: { emoji: "😴", barClass: "bg-accent", bgClass: "bg-accent/20" },
  excited: { emoji: "🤩", barClass: "bg-primary/80", bgClass: "bg-primary/20" },
  grateful: {
    emoji: "🙏",
    barClass: "bg-secondary/80",
    bgClass: "bg-secondary/20"
  }
};
const INSIGHTS = [
  {
    icon: "✨",
    titleHi: "Aap zyaadatar khush rehti hain",
    titleEn: "You're mostly happy",
    desc: "Past week mein positive moods dominant the."
  },
  {
    icon: "🌙",
    titleHi: "Raat ko anxiety thodi zyaada hoti hai",
    titleEn: "Evening anxiety pattern",
    desc: "Try evening meditation — it really helps!"
  },
  {
    icon: "💪",
    titleHi: "Regular check-ins bohot achhi baat hai",
    titleEn: "Great self-awareness",
    desc: "Apna khyal rakhna bohot zaroori hai 🌸"
  }
];
function MoodBar({
  mood,
  count,
  max
}) {
  const meta = MOOD_META[mood];
  const width = max > 0 ? Math.round(count / max * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl w-7 text-center", children: meta.emoji }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: `h-full rounded-full ${meta.barClass}`,
        initial: { width: 0 },
        animate: { width: `${width}%` },
        transition: { duration: 0.7, ease: "easeOut" }
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground w-5 text-right", children: count })
  ] });
}
function Trends() {
  const { recentCheckIns, isLoading } = useMoodCheckIns();
  const moodCounts = {};
  for (const c of recentCheckIns) {
    moodCounts[c.mood] = (moodCounts[c.mood] ?? 0) + 1;
  }
  const max = Math.max(
    0,
    ...Object.values(moodCounts).filter((v) => v !== void 0)
  );
  const sortedMoods = Object.keys(moodCounts).sort(
    (a, b) => (moodCounts[b] ?? 0) - (moodCounts[a] ?? 0)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Wellness Trends" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Apka mood journey / Your mood journey" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.1 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCard, { variant: "elevated", "data-ocid": "trends-mood-chart", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCardHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-foreground", children: "Mood breakdown — Last 14 days" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Pichle 2 hafte" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WarmCardBody, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-5 bg-muted/40 rounded animate-pulse"
            },
            i
          )) }) : sortedMoods.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: "🌱",
              titleEn: "No check-ins yet",
              titleHi: "Abhi koi mood track nahi hua",
              description: "Home page pe apna mood share karo, yahan dikhega!",
              "data-ocid": "trends-empty"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: sortedMoods.map((mood) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            MoodBar,
            {
              mood,
              count: moodCounts[mood] ?? 0,
              max
            },
            mood
          )) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.15 },
        className: "grid grid-cols-3 gap-3",
        children: [
          {
            value: recentCheckIns.length,
            labelEn: "Check-ins",
            labelHi: "Log"
          },
          {
            value: sortedMoods[0] ? MOOD_META[sortedMoods[0]].emoji : "—",
            labelEn: "Top mood",
            labelHi: "Mukhy mood"
          },
          {
            value: `${Math.round(recentCheckIns.filter((c) => ["happy", "calm", "excited", "grateful"].includes(c.mood)).length / Math.max(1, recentCheckIns.length) * 100)}%`,
            labelEn: "Positive",
            labelHi: "Positive"
          }
        ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          WarmCard,
          {
            "data-ocid": `trends-stat-${stat.labelEn.toLowerCase()}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCardBody, { className: "text-center py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-primary", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: stat.labelEn }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-primary/70", children: stat.labelHi })
            ] })
          },
          stat.labelEn
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCard, { variant: "ghost", "data-ocid": "trends-insights", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(WarmCardHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 16, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-foreground", children: "Naysha ki insights" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Personalized observations" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WarmCardBody, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: INSIGHTS.map((insight) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-3 bg-card rounded-xl p-3 border border-border",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: insight.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: insight.titleHi }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: insight.desc })
                ] })
              ]
            },
            insight.titleEn
          )) }) })
        ] })
      }
    )
  ] });
}
export {
  Trends as default
};
