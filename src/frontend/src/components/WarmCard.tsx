import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface WarmCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "elevated" | "ghost";
  "data-ocid"?: string;
}

export function WarmCard({
  children,
  className,
  variant = "default",
  "data-ocid": ocid,
}: WarmCardProps) {
  return (
    <div
      data-ocid={ocid}
      className={cn(
        "rounded-2xl",
        variant === "default" && "bg-card border border-border shadow-subtle",
        variant === "elevated" &&
          "bg-card shadow-warm border border-primary/10",
        variant === "ghost" && "bg-muted/40",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface WarmCardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function WarmCardHeader({ children, className }: WarmCardHeaderProps) {
  return <div className={cn("px-4 pt-4 pb-2", className)}>{children}</div>;
}

export function WarmCardBody({ children, className }: WarmCardHeaderProps) {
  return <div className={cn("px-4 pb-4", className)}>{children}</div>;
}
