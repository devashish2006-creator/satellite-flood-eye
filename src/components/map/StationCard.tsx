import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { MonitoringStation } from "@/types/flood";

const STATUS_LABEL: Record<MonitoringStation["status"], string> = {
  online: "LIVE",
  warning: "WARNING",
  offline: "OFFLINE",
};

const STATUS_CLASS: Record<MonitoringStation["status"], string> = {
  online: "text-safe",
  warning: "text-high",
  offline: "text-muted-foreground",
};

export function StationCard({
  station,
  onClose,
  className,
}: {
  station: MonitoringStation;
  onClose: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-60 rounded-lg border border-border bg-background/92 p-3 shadow-panel backdrop-blur",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Monitoring Station
          </p>
          <p className="truncate text-sm font-bold text-foreground">{station.name}</p>
        </div>
        <button
          type="button"
          aria-label="Close station details"
          onClick={onClose}
          className="rounded p-1 text-muted-foreground hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <dl className="mt-2.5 space-y-1.5 border-t border-border pt-2.5 text-[0.72rem]">
        <Row label="Water Level" value={station.waterLevel ? `${station.waterLevel} m` : "—"} />
        <Row
          label="Flow Rate"
          value={station.flowRate ? `${station.flowRate.toLocaleString()} m³/s` : "—"}
        />
        <Row label="Rainfall" value={station.rainfall ? `${station.rainfall} mm` : "—"} />
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-foreground">Status</dt>
          <dd className={cn("font-bold", STATUS_CLASS[station.status])}>
            ● {STATUS_LABEL[station.status]}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-foreground">{value}</dd>
    </div>
  );
}
