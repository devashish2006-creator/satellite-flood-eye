import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Panel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-xl border border-border bg-card shadow-panel",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function PanelHeader({
  title,
  action,
  className,
}: {
  title: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex min-h-12 items-center justify-between gap-3 border-b border-border px-4",
        className,
      )}
    >
      <h2 className="truncate text-[0.7rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {title}
      </h2>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

export function RiskBadge({
  level,
  children,
  className,
}: {
  level: "severe" | "high" | "moderate" | "safe";
  children: ReactNode;
  className?: string;
}) {
  const tone = {
    severe: "bg-severe text-destructive-foreground",
    high: "bg-high text-background",
    moderate: "bg-moderate text-background",
    safe: "bg-safe text-background",
  }[level];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-1 text-[0.62rem] font-bold tracking-[0.1em] uppercase",
        tone,
        className,
      )}
    >
      {children}
    </span>
  );
}
