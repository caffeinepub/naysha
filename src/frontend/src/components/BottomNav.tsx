import { useDmEntries } from "@/hooks/useDmEntries";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { Home, MessageCircle, TrendingUp, User } from "lucide-react";

const NAV_ITEMS = [
  { to: "/", labelEn: "Home", labelHi: "Ghar", icon: Home, ocid: "nav-home" },
  {
    to: "/inbox",
    labelEn: "DM",
    labelHi: "Sandesh",
    icon: MessageCircle,
    ocid: "nav-inbox",
  },
  {
    to: "/trends",
    labelEn: "Trends",
    labelHi: "Rujhaan",
    icon: TrendingUp,
    ocid: "nav-trends",
  },
  {
    to: "/profile",
    labelEn: "Profile",
    labelHi: "Mera",
    icon: User,
    ocid: "nav-profile",
  },
] as const;

export function BottomNav() {
  const { pendingCount } = useDmEntries();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-warm safe-area-pb">
      <div className="flex items-stretch justify-around max-w-md mx-auto">
        {NAV_ITEMS.map(({ to, labelEn, labelHi, icon: Icon, ocid }) => {
          const isActive =
            to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(to);
          const showBadge = to === "/inbox" && pendingCount > 0;

          return (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-2 px-4 min-w-0 flex-1 transition-smooth relative no-underline",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="relative">
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  className={cn("transition-smooth", isActive && "scale-110")}
                />
                {showBadge && (
                  <span className="absolute -top-1 -right-1 size-4 rounded-full bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center leading-none">
                    {pendingCount > 9 ? "9+" : pendingCount}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  "text-[10px] font-medium transition-smooth leading-none",
                  isActive && "font-semibold",
                )}
              >
                <span>{labelEn}</span>
                <span className="text-[9px] text-muted-foreground/70 block">
                  {labelHi}
                </span>
              </span>
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
