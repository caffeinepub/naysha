import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  titleEn: string;
  titleHi?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  "data-ocid"?: string;
}

export function EmptyState({
  icon,
  titleEn,
  titleHi,
  description,
  action,
  className,
  "data-ocid": ocid,
}: EmptyStateProps) {
  return (
    <div
      data-ocid={ocid}
      className={cn(
        "flex flex-col items-center justify-center text-center px-6 py-12 gap-4",
        className,
      )}
    >
      {icon && (
        <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl shadow-warm">
          {icon}
        </div>
      )}
      <div className="space-y-1">
        <h3 className="font-display text-lg font-semibold text-foreground">
          {titleEn}
        </h3>
        {titleHi && (
          <p className="text-sm text-primary font-medium">{titleHi}</p>
        )}
        {description && (
          <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
