import { WarmCard, WarmCardBody, WarmCardHeader } from "@/components/WarmCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useDmEntries } from "@/hooks/useDmEntries";
import { useMoodCheckIns } from "@/hooks/useMoodCheckIns";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Edit2, Leaf, LogIn, LogOut, Save } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function Profile() {
  const { identity, login, clear, isInitializing } = useInternetIdentity();
  const { profile, updateProfile } = useUserProfile();
  const { checkIns } = useMoodCheckIns();
  const { entries, pendingCount } = useDmEntries();

  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftBio, setDraftBio] = useState(profile.bio ?? "");

  function handleSave() {
    updateProfile({ name: draftName.trim() || profile.name, bio: draftBio });
    setEditing(false);
  }

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const STATS = [
    { value: checkIns.length, labelEn: "Check-ins", labelHi: "Log" },
    { value: entries.length, labelEn: "DMs tracked", labelHi: "DM" },
    {
      value: entries.length - pendingCount,
      labelEn: "Replied",
      labelHi: "Reply kiya",
    },
  ];

  return (
    <div className="px-4 py-5 space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl font-bold text-foreground">
          Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Apki jankari / Your info
        </p>
      </motion.div>

      {/* Avatar + name */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <WarmCard variant="elevated" data-ocid="profile-card">
          <WarmCardBody className="pt-5">
            <div className="flex items-center gap-4">
              <div className="size-16 rounded-2xl gradient-warm flex items-center justify-center shadow-warm flex-shrink-0">
                <span className="text-primary-foreground text-xl font-bold font-display">
                  {initials}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                {editing ? (
                  <div className="space-y-2">
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Naam / Name
                      </Label>
                      <Input
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        className="h-8 text-sm rounded-lg"
                        data-ocid="profile-name-input"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Bio
                      </Label>
                      <Input
                        value={draftBio}
                        onChange={(e) => setDraftBio(e.target.value)}
                        className="h-8 text-sm rounded-lg"
                        placeholder="Apne baare mein kuch batao..."
                        data-ocid="profile-bio-input"
                      />
                    </div>
                    <Button
                      size="sm"
                      onClick={handleSave}
                      data-ocid="profile-save"
                      className="rounded-lg text-xs gap-1"
                    >
                      <Save size={12} /> Bachao / Save
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-lg font-bold text-foreground truncate">
                        {profile.name}
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(true);
                          setDraftName(profile.name);
                          setDraftBio(profile.bio ?? "");
                        }}
                        data-ocid="profile-edit"
                        aria-label="Edit profile"
                        className="text-muted-foreground hover:text-primary transition-smooth p-1 rounded-lg hover:bg-primary/8"
                      >
                        <Edit2 size={15} />
                      </button>
                    </div>
                    {profile.bio && (
                      <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                        {profile.bio}
                      </p>
                    )}
                    {identity && (
                      <p className="text-[10px] text-muted-foreground mt-1 font-mono truncate">
                        {identity.getPrincipal().toText().slice(0, 20)}…
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </WarmCardBody>
        </WarmCard>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-3 gap-3"
      >
        {STATS.map((s) => (
          <WarmCard
            key={s.labelEn}
            data-ocid={`profile-stat-${s.labelEn.replace(/\s/g, "-").toLowerCase()}`}
          >
            <WarmCardBody className="text-center py-3">
              <p className="font-display text-2xl font-bold text-primary">
                {s.value}
              </p>
              <p className="text-[10px] text-muted-foreground">{s.labelEn}</p>
              <p className="text-[10px] text-primary/70">{s.labelHi}</p>
            </WarmCardBody>
          </WarmCard>
        ))}
      </motion.div>

      {/* Auth section */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <WarmCard data-ocid="profile-auth-section">
          <WarmCardHeader>
            <h3 className="font-display text-base font-semibold text-foreground">
              Account / Khata
            </h3>
          </WarmCardHeader>
          <WarmCardBody>
            {identity ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 bg-secondary/15 rounded-xl px-3 py-2.5 border border-secondary/25">
                  <span className="size-2 rounded-full bg-secondary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground">
                      Connected via Internet Identity
                    </p>
                    <p className="text-[10px] text-muted-foreground font-mono truncate">
                      {identity.getPrincipal().toText()}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clear}
                  data-ocid="profile-logout"
                  className="w-full rounded-xl text-sm border-destructive/30 text-destructive hover:bg-destructive/8 gap-2"
                >
                  <LogOut size={14} /> Logout / Bahar jaao
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Internet Identity se connect karo apna data save karne ke
                  liye.
                </p>
                <Button
                  onClick={login}
                  disabled={isInitializing}
                  data-ocid="profile-login"
                  className="w-full rounded-xl gap-2"
                >
                  <LogIn size={14} />
                  {isInitializing ? "Connecting..." : "Login / Connect karo"}
                </Button>
              </div>
            )}
          </WarmCardBody>
        </WarmCard>
      </motion.div>

      <Separator />

      {/* About Naysha */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <div className="flex items-center gap-2 justify-center py-2">
          <div className="size-6 rounded-lg gradient-warm flex items-center justify-center">
            <Leaf size={12} className="text-primary-foreground" />
          </div>
          <span className="font-display text-sm font-semibold text-foreground">
            Naysha
          </span>
          <span className="text-xs text-muted-foreground">
            — Apki AI Saheli
          </span>
        </div>
        <p className="text-center text-[10px] text-muted-foreground">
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
      </motion.div>
    </div>
  );
}
