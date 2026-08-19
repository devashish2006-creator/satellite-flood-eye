import { useState } from "react";
import { Compass, Layers, Minus, Plus } from "lucide-react";
import { toast } from "sonner";

import satelliteMap from "@/assets/satellite-map.jpg";
import { Button } from "@/components/ui/button";
import { legendItems } from "@/lib/jaldrishti-data";
import { cn } from "@/lib/utils";

const RIVER_PATH =
  "M 250 -20 C 300 90 330 200 430 280 C 520 350 620 360 690 440 C 740 500 720 590 650 630 C 700 730 810 780 930 750 C 1050 720 1130 630 1230 660 C 1320 690 1310 830 1370 950 C 1420 1050 1480 1110 1560 1180";

const ZONES = [
  {
    id: "moderate",
    label: "Khadki Village",
    token: "moderate" as const,
    d: "M 470 60 L 760 40 L 880 170 L 830 330 L 640 350 L 500 250 Z",
    marker: { x: 640, y: 190 },
  },
  {
    id: "high",
    label: "Shivaji Nagar",
    token: "high" as const,
    d: "M 700 380 L 900 330 L 1010 460 L 990 640 L 800 700 L 690 560 Z",
    marker: { x: 855, y: 470 },
  },
  {
    id: "severe",
    label: "Riverside Colony",
    token: "severe" as const,
    d: "M 800 600 L 1010 560 L 1140 660 L 1150 830 L 960 900 L 810 800 Z",
    marker: { x: 965, y: 690 },
  },
];

const FLOW_ARROWS = [
  { x: 500, y: 120, r: -150 },
  { x: 900, y: 450, r: -160 },
  { x: 1000, y: 780, r: -170 },
  { x: 620, y: 620, r: 200 },
];

const SCALE_TICKS = ["0", "1 km", "2 km", "3 km"];

type MapVariant = "full" | "compact";

export function FloodMap({
  variant = "full",
  className,
}: {
  variant?: MapVariant;
  className?: string;
}) {
  const [zoom, setZoom] = useState(1);
  const [showRisk, setShowRisk] = useState(true);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card shadow-panel",
        className,
      )}
    >
      <div className="absolute inset-0">
        <img
          src={satelliteMap}
          alt="Satellite imagery of the Tapi river basin near Jalgaon, Maharashtra"
          width={1536}
          height={1152}
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
          style={{ transform: `scale(${zoom})` }}
        />
      </div>

      <svg
        viewBox="0 0 1536 1152"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `scale(${zoom})` }}
        aria-hidden="true"
      >
        <defs>
          <marker
            id="jd-arrow-water"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--water)" />
          </marker>
          <linearGradient id="jd-river" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--water)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--water)" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Water body highlight */}
        <path
          d={RIVER_PATH}
          fill="none"
          stroke="url(#jd-river)"
          strokeWidth="46"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d={RIVER_PATH}
          fill="none"
          stroke="var(--water)"
          strokeWidth="60"
          strokeLinecap="round"
          opacity="0.18"
          className="animate-flow"
        />

        {/* Animated flow direction along the channel */}
        <path
          d={RIVER_PATH}
          fill="none"
          stroke="oklch(0.98 0.01 250)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="4 20"
          markerMid="url(#jd-arrow-water)"
          className="animate-dash"
          opacity="0.9"
        />

        {showRisk &&
          ZONES.map((zone) => (
            <g key={zone.id}>
              <path
                d={zone.d}
                fill={`var(--${zone.token})`}
                fillOpacity="0.28"
                stroke={`var(--${zone.token})`}
                strokeWidth="4"
                strokeDasharray="14 10"
                className="animate-dash"
              />
              <path
                d={zone.d}
                fill={`var(--${zone.token})`}
                fillOpacity="0.14"
                className="animate-flow"
              />
            </g>
          ))}

        {showRisk &&
          FLOW_ARROWS.map((a, i) => (
            <g
              key={i}
              transform={`translate(${a.x} ${a.y}) rotate(${a.r})`}
              className="animate-flow"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <path
                d="M -40 0 L 40 0"
                stroke="var(--high)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="10 8"
              />
              <path d="M 40 0 L 24 -10 L 24 10 Z" fill="var(--high)" />
            </g>
          ))}

        {/* Safe zone boundary + evacuation route */}
        <path
          d="M 1140 940 C 1180 830 1360 810 1440 900 C 1500 970 1450 1090 1320 1100 C 1210 1108 1120 1040 1140 940 Z"
          fill="var(--safe)"
          fillOpacity="0.2"
          stroke="var(--safe)"
          strokeWidth="4"
          strokeDasharray="14 10"
          className="animate-dash"
        />
        <path
          d="M 965 690 C 1080 760 1150 860 1290 960"
          fill="none"
          stroke="var(--safe)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="18 14"
          className="animate-dash"
        />
      </svg>

      {/* Markers */}
      {showRisk &&
        ZONES.map((zone) => (
          <MapMarker
            key={zone.id}
            token={zone.token}
            label={zone.label}
            x={(zone.marker.x / 1536) * 100}
            y={(zone.marker.y / 1152) * 100}
          />
        ))}
      <MapMarker token="water" label="Bhusawal Road" x={41} y={57} />

      <div
        className="pointer-events-none absolute flex flex-col items-center gap-1 text-center"
        style={{ left: "84%", top: "84%", transform: "translate(-50%, -50%)" }}
      >
        <div className="grid size-11 place-items-center rounded-full border-2 border-safe bg-background/70 text-safe backdrop-blur">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <path d="M12 3 2 11h3v9h6v-6h2v6h6v-9h3z" />
          </svg>
        </div>
        <p className="text-xs font-semibold text-foreground drop-shadow-md">Safe Zone</p>
        <p className="text-[0.65rem] text-foreground/80 drop-shadow-md">
          Government School (2.8 km)
        </p>
      </div>

      <p
        className="pointer-events-none absolute text-sm font-semibold text-foreground/90 drop-shadow-lg"
        style={{ left: "36%", top: "78%" }}
      >
        Jalgaon City
      </p>
      <p
        className="pointer-events-none absolute rotate-[38deg] text-xs font-medium tracking-wide text-water drop-shadow-lg"
        style={{ left: "43%", top: "68%" }}
      >
        Tapi River
      </p>

      {/* Compass */}
      <div className="absolute top-4 left-4 grid size-11 place-items-center rounded-full border border-border/70 bg-background/70 text-foreground backdrop-blur">
        <Compass className="size-5" />
      </div>

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button
          size="icon"
          variant="secondary"
          aria-label="Toggle risk layers"
          className="size-10 border border-border bg-background/75 backdrop-blur hover:bg-accent"
          onClick={() => {
            setShowRisk((v) => !v);
            toast.info(showRisk ? "Risk layers hidden" : "Risk layers visible");
          }}
        >
          <Layers className="size-5" />
        </Button>
        <div className="flex flex-col overflow-hidden rounded-md border border-border bg-background/75 backdrop-blur">
          <Button
            size="icon"
            variant="ghost"
            aria-label="Zoom in"
            className="size-10 rounded-none"
            onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))}
          >
            <Plus className="size-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Zoom out"
            className="size-10 rounded-none border-t border-border"
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.2).toFixed(2)))}
          >
            <Minus className="size-5" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      {variant === "full" && (
        <div className="absolute bottom-16 left-4 hidden w-52 rounded-lg border border-border bg-background/85 p-3 backdrop-blur sm:block">
          <p className="mb-2 border-b border-border pb-2 text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Legend
          </p>
          <ul className="space-y-2">
            {legendItems.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-[0.7rem]">
                <LegendGlyph kind={item.kind} token={item.token} />
                <span className="text-foreground/90">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Scale bar */}
      <div className="absolute bottom-4 left-4 flex items-end gap-1">
        <div>
          <div className="flex">
            {SCALE_TICKS.slice(1).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 w-8 border border-foreground/70",
                  i % 2 === 0 ? "bg-foreground/80" : "bg-background/60",
                )}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[0.6rem] text-foreground/80">
            {SCALE_TICKS.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LegendGlyph({
  kind,
  token,
}: {
  kind: "swatch" | "arrow" | "dashed";
  token: string;
}) {
  if (kind === "swatch") {
    return (
      <span
        className="size-3 shrink-0 rounded-[3px]"
        style={{ backgroundColor: `var(--${token})` }}
      />
    );
  }
  if (kind === "arrow") {
    return (
      <svg viewBox="0 0 24 10" className="h-2.5 w-4 shrink-0">
        <path d="M0 5h16" stroke="var(--water)" strokeWidth="2" />
        <path d="M16 1 L23 5 L16 9 Z" fill="var(--water)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 4" className="h-1 w-4 shrink-0">
      <path
        d="M0 2h24"
        stroke="var(--water)"
        strokeWidth="3"
        strokeDasharray="5 4"
      />
    </svg>
  );
}

function MapMarker({
  token,
  label,
  x,
  y,
}: {
  token: string;
  label: string;
  x: number;
  y: number;
}) {
  return (
    <div
      className="pointer-events-none absolute flex items-center gap-2"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
    >
      <span className="relative grid size-3.5 shrink-0 place-items-center">
        <span
          className="absolute size-3.5 rounded-full animate-pulse-ring"
          style={{ backgroundColor: `var(--${token})` }}
        />
        <span
          className="size-3.5 rounded-full border-2 border-background"
          style={{ backgroundColor: `var(--${token})` }}
        />
      </span>
      <span className="text-xs font-semibold whitespace-nowrap text-foreground drop-shadow-lg">
        {label}
      </span>
    </div>
  );
}
