import { Radio } from "lucide-react";

import { riskLabel, riskTextClass } from "@/lib/jaldrishti-data";
import { cn } from "@/lib/utils";
import type { Severity } from "@/types/flood";
import type { SelectedRiver } from "@/types/river";

export function RiverInfoCard({
  river,
  riskLevel = "high",
  monitoring,
  className,
}: {
  river: SelectedRiver;
  riskLevel?: Severity;
  monitoring: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-60 rounded-lg border border-border bg-background/85 p-3 shadow-panel backdrop-blur",
        className,
      )}
    >
      <p className="truncate text-sm font-bold tracking-wide text-foreground uppercase">
        {river.name}
      </p>
      {river.formattedAddress && (
        <p className="mt-0.5 truncate text-[0.7rem] text-muted-foreground">
          {river.formattedAddress}
        </p>
      )}

      <p className="mt-2.5 flex items-center gap-1.5 text-[0.62rem] font-bold tracking-[0.12em] text-safe uppercase">
        <Radio className="size-3 animate-pulse" />
        Live Monitoring
      </p>

      <dl className="mt-2.5 space-y-1.5 border-t border-border pt-2.5 text-[0.7rem]">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-foreground">Risk Level</dt>
          <dd className={cn("font-bold", riskTextClass[riskLevel])}>{riskLabel[riskLevel]}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-foreground">Monitoring</dt>
          <dd className={cn("font-bold", monitoring ? "text-safe" : "text-muted-foreground")}>
            {monitoring ? "ACTIVE" : "PAUSED"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
