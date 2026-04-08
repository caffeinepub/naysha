import { WarmCard, WarmCardBody, WarmCardHeader } from "@/components/WarmCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDmEntries } from "@/hooks/useDmEntries";
import type { DmEntry, DmStatus } from "@/types";
import {
  Check,
  ClipboardCopy,
  Clock,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const PLATFORM_COLORS: Record<string, string> = {
  instagram: "bg-pink-100 text-pink-700 border-pink-200",
  snapchat: "bg-yellow-100 text-yellow-700 border-yellow-200",
  whatsapp: "bg-green-100 text-green-700 border-green-200",
  twitter: "bg-sky-100 text-sky-700 border-sky-200",
  other: "bg-muted text-muted-foreground border-border",
};

const STATUS_LABELS: Record<
  DmStatus,
  { en: string; hi: string; icon: React.ReactNode }
> = {
  pending: { en: "Pending", hi: "Baaki hai", icon: <Clock size={11} /> },
  replied: { en: "Replied", hi: "Reply kiya", icon: <Check size={11} /> },
  ignored: { en: "Ignored", hi: "Chhodha", icon: <X size={11} /> },
  scheduled: { en: "Scheduled", hi: "Baad mein", icon: <Clock size={11} /> },
};

// Pre-written reply suggestions keyed to context
function generateSuggestions(platform: string, dmText: string): string[] {
  const isInsta = platform === "instagram";
  const prefix = isInsta ? "📸 " : "👻 ";
  const lower = dmText.toLowerCase();

  if (
    lower.includes("hi") ||
    lower.includes("hello") ||
    lower.includes("hey")
  ) {
    return [
      `${prefix}Heyy! Kya haal hai? 😊`,
      `${prefix}Aww, hi! Bahut dino baad aaye! 🌸`,
      `${prefix}Hello hello! Kya chal raha hai aajkal? ✨`,
    ];
  }
  if (
    lower.includes("love") ||
    lower.includes("cute") ||
    lower.includes("beautiful")
  ) {
    return [
      `${prefix}Aww thank you so much! Tumhara din bhi sundar ho 🌸`,
      `${prefix}This made my day!! Too sweet of you 💕`,
      `${prefix}Haha thankuu! Tumse sikhti hoon main 😄`,
    ];
  }
  if (
    lower.includes("collab") ||
    lower.includes("work") ||
    lower.includes("paid")
  ) {
    return [
      `${prefix}Hi! Sure, please DM me your details and rates 😊`,
      `${prefix}Hello! I'd love to know more — can you share a brief? 📋`,
      `${prefix}Thanks for reaching out! My email is better for collabs 💌`,
    ];
  }
  return [
    `${prefix}Heyy! Thanks for the message 🌸`,
    `${prefix}Aww, that's so sweet of you! 💕`,
    `${prefix}Thanks! Aapka din accha ho ✨`,
  ];
}

function DmCard({
  entry,
  onStatusChange,
}: { entry: DmEntry; onStatusChange: (id: string, s: DmStatus) => void }) {
  const [expanded, setExpanded] = useState(false);
  const platformClass =
    PLATFORM_COLORS[entry.platform] ?? PLATFORM_COLORS.other;
  const status = STATUS_LABELS[entry.status];

  const initials = (entry.senderName ?? entry.senderHandle)
    .replace("@", "")
    .slice(0, 2)
    .toUpperCase();

  return (
    <WarmCard
      variant={entry.status === "pending" ? "elevated" : "default"}
      data-ocid={`dm-entry-${entry.id}`}
      className="transition-smooth"
    >
      <WarmCardBody className="pt-4">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="size-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm text-foreground truncate">
                {entry.senderName ?? entry.senderHandle}
              </span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium ${platformClass}`}
              >
                {entry.platform}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
              {entry.messagePreview}
            </p>
          </div>
          {/* Status badge */}
          <Badge
            variant="outline"
            className={`text-[10px] gap-1 flex-shrink-0 ${entry.status === "pending" ? "border-primary/30 text-primary" : ""}`}
          >
            {status.icon}
            {status.en}
          </Badge>
        </div>

        {/* Suggested reply */}
        {entry.suggestedReply && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-3 w-full text-left text-xs rounded-xl bg-primary/8 border border-primary/20 px-3 py-2 text-foreground hover:bg-primary/12 transition-smooth"
            data-ocid={`dm-reply-toggle-${entry.id}`}
          >
            <span className="text-primary font-semibold text-[10px] uppercase tracking-wide block mb-0.5">
              Naysha ka suggestion / Suggested reply
            </span>
            <span className={expanded ? "" : "line-clamp-1"}>
              {entry.suggestedReply}
            </span>
          </button>
        )}

        {/* Actions */}
        {entry.status === "pending" && (
          <div className="flex gap-2 mt-3">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onStatusChange(entry.id, "replied")}
              data-ocid={`dm-reply-${entry.id}`}
              className="flex-1 text-xs rounded-xl border-primary/30 text-primary hover:bg-primary/8"
            >
              <Check size={12} /> Reply kiya / Done
            </Button>
            <Button
              size="sm"
              variant="ghost"
              aria-label="Ignore this DM / Ye DM ignore karo"
              onClick={() => onStatusChange(entry.id, "ignored")}
              data-ocid={`dm-ignore-${entry.id}`}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              <X size={12} />
            </Button>
          </div>
        )}
      </WarmCardBody>
    </WarmCard>
  );
}

// ── Paste & Suggest Section ──────────────────────────────────────────────────

function PasteAndSuggest() {
  const [dmText, setDmText] = useState("");
  const [senderName, setSenderName] = useState("");
  const [platform, setPlatform] = useState<"instagram" | "snapchat">(
    "instagram",
  );
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  function handleGenerate() {
    if (!dmText.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setSuggestions(generateSuggestions(platform, dmText));
      setIsGenerating(false);
    }, 900);
  }

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      toast.success("Coparo ho gaya! / Copied to clipboard 📋");
    });
  }

  return (
    <WarmCard variant="elevated" data-ocid="paste-dm-section">
      <WarmCardHeader>
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-primary" />
          <h2 className="font-display text-base font-semibold text-foreground">
            Naya DM Paste Karo
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Koi DM mila? Paste karo, reply sujhao 💬
        </p>
      </WarmCardHeader>
      <WarmCardBody>
        {/* Sender + Platform */}
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Sender ka naam / Sender name"
            data-ocid="paste-sender-name"
            className="flex-1 min-w-0 text-xs px-3 py-2 rounded-xl border border-border bg-muted/40 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-smooth"
          />
          <div className="flex rounded-xl border border-border overflow-hidden bg-muted/40 flex-shrink-0">
            {(["instagram", "snapchat"] as const).map((p) => (
              <button
                key={p}
                type="button"
                data-ocid={`paste-platform-${p}`}
                onClick={() => setPlatform(p)}
                className={`text-[10px] px-2.5 py-2 font-semibold transition-smooth ${
                  platform === p
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {p === "instagram" ? "Insta" : "Snap"}
              </button>
            ))}
          </div>
        </div>

        {/* DM textarea */}
        <textarea
          value={dmText}
          onChange={(e) => setDmText(e.target.value)}
          placeholder="Yahan DM paste karo... / Paste the DM here..."
          data-ocid="paste-dm-textarea"
          rows={3}
          className="w-full text-xs px-3 py-2.5 rounded-xl border border-border bg-muted/40 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 resize-none transition-smooth mb-3"
        />

        {/* Generate button */}
        <Button
          size="sm"
          onClick={handleGenerate}
          disabled={!dmText.trim() || isGenerating}
          data-ocid="paste-generate-btn"
          className="w-full rounded-xl font-semibold text-sm"
        >
          {isGenerating ? (
            <span className="flex items-center gap-1.5">
              <span className="size-3.5 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
              Soch rahi hoon...
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Sparkles size={14} />
              Sujhao / Suggest Replies
            </span>
          )}
        </Button>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 space-y-2"
          >
            <p className="text-[10px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
              3 reply options / Reply ke options
            </p>
            {suggestions.map((s, i) => (
              <motion.div
                key={`suggestion-${i}-${s.slice(0, 8)}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-2 bg-primary/6 border border-primary/20 rounded-xl px-3 py-2.5"
                data-ocid={`suggestion-card-${i}`}
              >
                <p className="flex-1 text-xs text-foreground leading-relaxed min-w-0">
                  {s}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(s)}
                  aria-label={`Copy suggestion ${i + 1} / Option ${i + 1} copy karo`}
                  data-ocid={`suggestion-copy-${i}`}
                  className="flex-shrink-0 size-7 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-smooth"
                >
                  <ClipboardCopy size={13} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </WarmCardBody>
    </WarmCard>
  );
}

// ── Main Inbox page ──────────────────────────────────────────────────────────

export default function Inbox() {
  const { entries, isLoading, updateStatus, pendingCount } = useDmEntries();
  const [filter, setFilter] = useState<DmStatus | "all">("all");

  const filtered =
    filter === "all" ? entries : entries.filter((e) => e.status === filter);

  const FILTERS: {
    value: DmStatus | "all";
    labelEn: string;
    labelHi: string;
  }[] = [
    { value: "all", labelEn: "All", labelHi: "Sab" },
    { value: "pending", labelEn: "Pending", labelHi: "Baaki" },
    { value: "replied", labelEn: "Replied", labelHi: "Reply kiya" },
  ];

  return (
    <div className="px-4 py-5 space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-end justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              DM Inbox
            </h1>
            <p className="text-sm text-muted-foreground">Sandesh / Messages</p>
          </div>
          {pendingCount > 0 && (
            <span className="text-xs font-semibold text-primary bg-primary/10 border border-primary/20 rounded-full px-2.5 py-1">
              {pendingCount} pending
            </span>
          )}
        </div>
      </motion.div>

      {/* Paste & Suggest section */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <PasteAndSuggest />
      </motion.div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            data-ocid={`inbox-filter-${f.value}`}
            onClick={() => setFilter(f.value)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-smooth border ${
              filter === f.value
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted/40 text-muted-foreground border-border hover:border-primary/30"
            }`}
          >
            {f.labelEn} / {f.labelHi}
          </button>
        ))}
      </div>

      {/* DM list */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 bg-muted/40 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<MessageCircle size={28} className="text-primary" />}
          titleEn="No messages here"
          titleHi="Koi sandesh nahi"
          description="Jab koi DM aayega, yahan dikhega. Filhaal sab clear hai! 🎉"
          data-ocid="inbox-empty"
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <DmCard entry={entry} onStatusChange={updateStatus} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
