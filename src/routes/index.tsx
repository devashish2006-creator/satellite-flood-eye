import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, ChevronDown, Play, Radar, Waves } from "lucide-react";
import { toast } from "sonner";

import { DashboardShell } from "@/components/jaldrishti/dashboard-shell";
import { FloodMap } from "@/components/jaldrishti/flood-map";
import {
  ActiveAlertPanel,
  EvacuationCta,
  ImpactZonesPanel,
  OverallRiskPanel,
  QuickActionsPanel,
  RainfallForecastPanel,
  RealtimeParametersPanel,
  WaterFlowPanel,
} from "@/components/jaldrishti/dashboard-panels";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { models, rivers } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JalDrishti — AI Satellite Flood Prediction Dashboard" },
      {
        name: "description",
        content:
          "Live satellite flood monitoring for the Tapi basin: risk zones, river levels, rainfall forecasts, evacuation routes and safe zones.",
      },
      { property: "og:title", content: "JalDrishti — AI Flood Intelligence Dashboard" },
      {
        property: "og:description",
        content:
          "Real-time AI flood prediction with satellite risk zones, water-flow direction and evacuation planning.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [river, setRiver] = useState(rivers[0]!);
  const [model, setModel] = useState(models[0]!);

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-4">
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-card p-3 shadow-panel sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr_auto]">
            <FieldSelect
              label="Select River"
              icon={<Waves className="size-3.5" />}
              value={river}
              options={rivers}
              onChange={setRiver}
            />
            <FieldSelect
              label="Select Date"
              icon={<CalendarDays className="size-3.5" />}
              value="10 May 2025, 11:45 AM"
              options={[
                "10 May 2025, 11:45 AM",
                "10 May 2025, 06:00 AM",
                "09 May 2025, 11:45 PM",
              ]}
              onChange={() => toast.info("Timeline snapshot loaded")}
            />
            <FieldSelect
              label="Prediction Model"
              icon={<Radar className="size-3.5" />}
              value={model}
              options={models}
              onChange={setModel}
            />
            <div className="flex items-end">
              <Button
                className="w-full gap-2 shadow-glow"
                onClick={() =>
                  toast.success(`Running ${model} simulation on ${river}`, {
                    description: "Rendering 6-hour inundation forecast…",
                  })
                }
              >
                <Play className="size-4" />
                View Simulation
              </Button>
            </div>
          </div>

          <FloodMap className="aspect-[4/3] w-full lg:aspect-[16/11]" />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
            <ActiveAlertPanel />
            <RainfallForecastPanel />
          </div>

          <EvacuationCta />
        </div>

        <aside className="min-w-0 space-y-4">
          <OverallRiskPanel />
          <RealtimeParametersPanel />
          <ImpactZonesPanel />
          <WaterFlowPanel />
          <QuickActionsPanel />
        </aside>
      </div>
    </DashboardShell>
  );
}

function FieldSelect({
  label,
  icon,
  value,
  options,
  onChange,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 flex items-center gap-1.5 text-[0.68rem] text-muted-foreground">
        {icon}
        {label}
      </p>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-10 w-full border-border bg-panel">
          <SelectValue />
          <ChevronDown className="sr-only" />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
