import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Brain,
  ChevronRight,
  CloudRain,
  Download,
  Droplets,
  Gauge,
  Navigation,
  PhoneCall,
  Share2,
  Siren,
  Thermometer,
  Waves,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { Panel, PanelHeader, RiskBadge } from "@/components/jaldrishti/panel";
import { Button } from "@/components/ui/button";
import {
  impactZones,
  rainfallForecast,
  realtimeParameters,
  riskBgClass,
  riskLabel,
} from "@/lib/jaldrishti-data";

const paramIcons = {
  level: Gauge,
  rain: Droplets,
  flow: Waves,
  temp: Thermometer,
  ai: Brain,
} as const;

export function OverallRiskPanel() {
  return (
    <Panel className="p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Overall Flood Risk
        </h2>
        <RiskBadge level="severe" className="px-3 py-1.5 text-xs">
          High
        </RiskBadge>
      </div>
      <div className="flex items-center gap-4">
        <div className="grid size-20 shrink-0 place-items-center rounded-full border-2 border-severe/70 bg-severe/10">
          <Siren className="size-8 text-severe" />
        </div>
        <p className="min-w-0 text-sm leading-relaxed text-foreground/85">
          AI Prediction indicates high flood risk in low lying areas in next 6 hours.
        </p>
      </div>
    </Panel>
  );
}

export function RealtimeParametersPanel() {
  return (
    <Panel>
      <PanelHeader title="Real-Time Parameters" />
      <ul className="divide-y divide-border">
        {realtimeParameters.map((p) => {
          const Icon = paramIcons[p.icon as keyof typeof paramIcons];
          return (
            <li key={p.label} className="flex items-center gap-3 px-4 py-3">
              <span
                className="grid size-8 shrink-0 place-items-center rounded-lg"
                style={{
                  backgroundColor: `color-mix(in oklab, var(--${p.tone}) 18%, transparent)`,
                  color: `var(--${p.tone})`,
                }}
              >
                <Icon className="size-4" />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-foreground/85">
                {p.label}
              </span>
              <span className="flex shrink-0 items-center gap-1 text-sm font-bold">
                {p.trend === "up" && <ArrowUpRight className="size-4 text-severe" />}
                {p.value}
              </span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

export function ImpactZonesPanel() {
  return (
    <Panel>
      <PanelHeader title="Predicted Impact Zones" />
      <ul className="divide-y divide-border">
        {impactZones.slice(0, 3).map((z) => (
          <li key={z.name} className="flex items-center gap-3 px-4 py-3">
            <span className={`size-2.5 shrink-0 rounded-full ${riskBgClass[z.level]}`} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{z.name}</p>
              <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
                Estimated Arrival: {z.eta}
              </p>
            </div>
            <RiskBadge level={z.level}>{riskLabel[z.level]}</RiskBadge>
          </li>
        ))}
      </ul>
      <div className="p-2">
        <Button asChild variant="ghost" className="w-full justify-start gap-2 text-primary">
          <Link to="/flood-prediction">
            <ChevronRight className="size-4" />
            View All Zones
          </Link>
        </Button>
      </div>
    </Panel>
  );
}

export function ActiveAlertPanel() {
  return (
    <Panel className="border-severe/50 bg-severe/10 p-4">
      <div className="mb-3 flex items-center gap-2">
        <Siren className="size-4 text-severe" />
        <h2 className="text-[0.72rem] font-bold tracking-[0.14em] text-severe uppercase">
          Active Alert
        </h2>
      </div>
      <p className="text-sm leading-relaxed text-foreground/85">
        High flood risk predicted in Riverside Colony and nearby areas. Please stay alert.
      </p>
      <Button asChild variant="destructive" className="mt-4 w-full">
        <Link to="/alerts">View Alerts</Link>
      </Button>
    </Panel>
  );
}

export function RainfallForecastPanel() {
  return (
    <Panel>
      <PanelHeader
        title="Rainfall Forecast"
        action={
          <Button asChild variant="link" className="h-auto p-0 text-xs text-primary">
            <Link to="/rainfall-data">View More</Link>
          </Button>
        }
      />
      <div className="grid grid-cols-2 divide-border sm:grid-cols-4 sm:divide-x">
        {rainfallForecast.map((f) => (
          <div key={f.label} className="flex flex-col items-center gap-2 px-3 py-4">
            <p className="text-xs text-muted-foreground">{f.label}</p>
            <CloudRain
              className="size-7 text-water"
              style={{ opacity: 0.45 + f.intensity * 0.55 }}
            />
            <p className="text-sm font-bold">{f.value}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function WaterFlowPanel() {
  return (
    <Panel>
      <PanelHeader title="Water Flow Prediction" />
      <div className="flex items-center gap-4 p-4">
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <p className="text-xs text-muted-foreground">Predicted Flow Direction</p>
            <p className="mt-1 flex items-center gap-2 text-lg font-bold">
              South-East
              <ArrowRight className="size-5 rotate-45 text-water" />
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Distance Covered</p>
            <p className="mt-1 text-lg font-bold">~ 25.7 km</p>
          </div>
        </div>
        <svg viewBox="0 0 140 100" className="h-24 w-32 shrink-0">
          <path
            d="M 10 20 C 60 10 40 55 80 55 C 120 55 110 90 60 92"
            fill="none"
            stroke="var(--water)"
            strokeWidth="3"
            strokeDasharray="8 6"
            className="animate-dash"
          />
          <circle cx="10" cy="20" r="5" fill="var(--safe)" />
          <circle cx="52" cy="30" r="5" fill="var(--safe)" />
          <circle cx="80" cy="55" r="5" fill="var(--moderate)" />
          <circle cx="104" cy="76" r="5" fill="var(--high)" />
          <circle cx="60" cy="92" r="5" fill="var(--severe)" />
        </svg>
      </div>
    </Panel>
  );
}

export function EvacuationCta() {
  return (
    <Link
      to="/evacuation"
      className="flex items-center gap-4 rounded-xl bg-primary px-5 py-4 text-primary-foreground shadow-glow transition-transform hover:scale-[1.01]"
    >
      <Navigation className="size-7 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-lg font-bold">Find Safe Evacuation Route</p>
        <p className="truncate text-xs opacity-85">
          Get safest route to nearest safe zone
        </p>
      </div>
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-foreground/15">
        <ChevronRight className="size-5" />
      </span>
    </Link>
  );
}

const quickActions = [
  { label: "Share Location", icon: Share2, tone: "safe", msg: "Location shared with control room" },
  { label: "Siren Alert", icon: BellRing, tone: "severe", msg: "Siren alert triggered in 3 wards" },
  { label: "Download Report", icon: Download, tone: "water", msg: "Flood report download started" },
  { label: "Emergency Contacts", icon: PhoneCall, tone: "high", msg: "Emergency contact list opened" },
];

export function QuickActionsPanel() {
  return (
    <Panel>
      <PanelHeader title="Quick Actions" />
      <div className="grid grid-cols-2 gap-2 p-3 lg:grid-cols-4">
        {quickActions.map((a) => (
          <button
            key={a.label}
            type="button"
            onClick={() => toast.success(a.msg)}
            className="flex flex-col items-start gap-2 rounded-lg border border-border bg-panel px-3 py-2.5 text-left transition-colors hover:bg-accent"
          >
            <a.icon className="size-4" style={{ color: `var(--${a.tone})` }} />
            <span className="text-[0.7rem] leading-tight font-medium">{a.label}</span>
          </button>
        ))}
      </div>
    </Panel>
  );
}
