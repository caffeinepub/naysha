import { WarmCard, WarmCardBody, WarmCardHeader } from "@/components/WarmCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { useMoodCheckIns } from "@/hooks/useMoodCheckIns";
import type { MoodLabel } from "@/types";
import { TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const MOOD_META: Record<
  MoodLabel,
  { emoji: string; barClass: string; bgClass: string }
> = {
  happy: { emoji: "😊", barClass: "bg-primary", bgClass: "bg-primary/15" },
  calm: { emoji: "😌", barClass: "bg-secondary", bgClass: "bg-secondary/25" },
  sad: { emoji: "😢", barClass: "bg-muted-foreground/50", bgClass: "bg-muted" },
  anxious: {
    emoji: "😰",
    barClass: "bg-destructive/60",
    bgClass: "bg-destructive/15",
  },
  tired: { emoji: "😴", barClass: "bg-accent", bgClass: "bg-accent/20" },
  excited: { emoji: "🤩", barClass: "bg-primary/80", bgClass: "bg-primary/20" },
  grateful: {
    emoji: "🙏",
    barClass: "bg-secondary/80",
    bgClass: "bg-secondary/20",
  },
};

const INSIGHTS = [
  {
    icon: "✨",
    titleHi: "Aap zyaadatar khush rehti hain",
    titleEn: "You're mostly happy",
    desc: "Past week mein positive moods dominant the.",
  },
  {
    icon: "🌙",
    titleHi: "Raat ko anxiety thodi zyaada hoti hai",
    titleEn: "Evening anxiety pattern",
    desc: "Try evening meditation — it really helps!",
  },
  {
    icon: "💪",
    titleHi: "Regular check-ins bohot achhi baat hai",
    titleEn: "Great self-awareness",
    desc: "Apna khyal rakhna bohot zaroori hai 🌸",
  },
];

function MoodBar({
  mood,
  count,
  max,
}: { mood: MoodLabel; count: number; max: number }) {
  const meta = MOOD_META[mood];
  const width = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl w-7 text-center">{meta.emoji}</span>
      <div className="flex-1">
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${meta.barClass}`}
            initial={{ width: 0 }}
            animate={{ width: `${width}%` }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        </div>
      </div>
      <span className="text-xs font-semibold text-foreground w-5 text-right">
        {count}
      </span>
    </div>
  );
}

export default function Trends() {
  const { recentCheckIns, isLoading } = useMoodCheckIns();

  // Tally moods
  const moodCounts: Partial<Record<MoodLabel, number>> = {};
  for (const c of recentCheckIns) {
    moodCounts[c.mood] = (moodCounts[c.mood] ?? 0) + 1;
  }
  const max = Math.max(
    0,
    ...Object.values(moodCounts).filter((v): v is number => v !== undefined),
  );
  const sortedMoods = (Object.keys(moodCounts) as MoodLabel[]).sort(
    (a, b) => (moodCounts[b] ?? 0) - (moodCounts[a] ?? 0),
  );

  return (
    <div className="px-4 py-5 space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl font-bold text-foreground">
          Wellness Trends
        </h1>
        <p className="text-sm text-muted-foreground">
          Apka mood journey / Your mood journey
        </p>
      </motion.div>

      {/* Mood breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <WarmCard variant="elevated" data-ocid="trends-mood-chart">
          <WarmCardHeader>
            <h2 className="font-display text-base font-semibold text-foreground">
              Mood breakdown — Last 14 days
            </h2>
            <p className="text-xs text-muted-foreground">Pichle 2 hafte</p>
          </WarmCardHeader>
          <WarmCardBody>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-5 bg-muted/40 rounded animate-pulse"
                  />
                ))}
              </div>
            ) : sortedMoods.length === 0 ? (
              <EmptyState
                icon="🌱"
                titleEn="No check-ins yet"
                titleHi="Abhi koi mood track nahi hua"
                description="Home page pe apna mood share karo, yahan dikhega!"
                data-ocid="trends-empty"
              />
            ) : (
              <div className="space-y-3">
                {sortedMoods.map((mood) => (
                  <MoodBar
                    key={mood}
                    mood={mood}
                    count={moodCounts[mood] ?? 0}
                    max={max}
                  />
                ))}
              </div>
            )}
          </WarmCardBody>
        </WarmCard>
      </motion.div>

      {/* Summary stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-3 gap-3"
      >
        {[
          {
            value: recentCheckIns.length,
            labelEn: "Check-ins",
            labelHi: "Log",
          },
          {
            value: sortedMoods[0] ? MOOD_META[sortedMoods[0]].emoji : "—",
            labelEn: "Top mood",
            labelHi: "Mukhy mood",
          },
          {
            value: `${Math.round((recentCheckIns.filter((c) => ["happy", "calm", "excited", "grateful"].includes(c.mood)).length / Math.max(1, recentCheckIns.length)) * 100)}%`,
            labelEn: "Positive",
            labelHi: "Positive",
          },
        ].map((stat) => (
          <WarmCard
            key={stat.labelEn}
            data-ocid={`trends-stat-${stat.labelEn.toLowerCase()}`}
          >
            <WarmCardBody className="text-center py-3">
              <p className="font-display text-2xl font-bold text-primary">
                {stat.value}
              </p>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                {stat.labelEn}
              </p>
              <p className="text-[10px] text-primary/70">{stat.labelHi}</p>
            </WarmCardBody>
          </WarmCard>
        ))}
      </motion.div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <WarmCard variant="ghost" data-ocid="trends-insights">
          <WarmCardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-primary" />
              <h2 className="font-display text-base font-semibold text-foreground">
                Naysha ki insights
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              Personalized observations
            </p>
          </WarmCardHeader>
          <WarmCardBody>
            <div className="space-y-3">
              {INSIGHTS.map((insight) => (
                <div
                  key={insight.titleEn}
                  className="flex items-start gap-3 bg-card rounded-xl p-3 border border-border"
                >
                  <span className="text-xl">{insight.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {insight.titleHi}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {insight.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </WarmCardBody>
        </WarmCard>
      </motion.div>
    </div>
  );
}
