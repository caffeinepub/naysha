import { BottomNav } from "@/components/BottomNav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useUserProfile } from "@/hooks/useUserProfile";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Leaf, LogIn, LogOut } from "lucide-react";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Suprabhat"; // Good morning
  if (hour < 17) return "Namaste"; // Good afternoon
  if (hour < 20) return "Shubh Sham"; // Good evening
  return "Shubh Ratri"; // Good night
}

export function Layout({ children, className }: LayoutProps) {
  const { identity, login, clear, isInitializing } = useInternetIdentity();
  const { profile } = useUserProfile();
  const isLoggedIn = !!identity;

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
        <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto w-full">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-xl gradient-warm flex items-center justify-center shadow-warm">
              <Leaf
                size={16}
                className="text-primary-foreground"
                strokeWidth={2.2}
              />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              Naysha
            </span>
          </div>

          {/* Right: greeting + avatar / login */}
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-muted-foreground leading-none">
                    {getGreeting()}
                  </p>
                  <p className="text-sm font-semibold text-foreground leading-tight">
                    {profile.name}
                  </p>
                </div>
                <button
                  className="relative group cursor-pointer bg-transparent border-0 p-0"
                  onClick={clear}
                  type="button"
                  aria-label="Logout"
                  data-ocid="header-avatar"
                >
                  <Avatar className="size-9 border-2 border-primary/30 shadow-warm">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-secondary border-2 border-card" />
                  <div className="absolute right-0 top-10 hidden group-hover:flex items-center gap-1 bg-card border border-border rounded-lg px-2.5 py-1.5 shadow-subtle text-xs text-muted-foreground whitespace-nowrap z-50">
                    <LogOut size={11} /> Logout
                  </div>
                </button>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={login}
                disabled={isInitializing}
                data-ocid="header-login"
                className="gap-1.5 text-xs rounded-full border-primary/30 text-primary hover:bg-primary/5"
              >
                <LogIn size={14} />
                {isInitializing ? "..." : "Login"}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main scroll area */}
      <main
        className={cn(
          "flex-1 overflow-y-auto pb-24 max-w-md mx-auto w-full",
          className,
        )}
      >
        {children}
      </main>

      {/* Bottom nav */}
      <BottomNav />

      {/* Footer credit */}
      <div className="fixed bottom-16 left-0 right-0 pointer-events-none z-30">
        {/* intentionally empty — branding is in footer below nav */}
      </div>
    </div>
  );
}
