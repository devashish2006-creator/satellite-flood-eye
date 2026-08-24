import { Compass, Crosshair, Layers, Loader2, Minus, Plus, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

export function MapCompass() {
  return (
    <div className="pointer-events-none absolute top-4 left-4 z-10 grid size-11 place-items-center rounded-full border border-border/70 bg-background/70 text-foreground backdrop-blur">
      <Compass className="size-5" />
    </div>
  );
}

export function MapControls({
  showRisk,
  onToggleRisk,
  onZoomIn,
  onZoomOut,
  onLocate,
  onReset,
  isLocating,
}: {
  showRisk: boolean;
  onToggleRisk: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onLocate: () => void;
  onReset: () => void;
  isLocating: boolean;
}) {
  return (
    <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
      <Button
        size="icon"
        variant="secondary"
        aria-label={showRisk ? "Hide flood risk layers" : "Show flood risk layers"}
        title="Toggle flood risk layers"
        className="size-10 border border-border bg-background/80 backdrop-blur hover:bg-accent"
        onClick={onToggleRisk}
      >
        <Layers className={showRisk ? "size-5 text-water" : "size-5 text-muted-foreground"} />
      </Button>

      <div className="flex flex-col overflow-hidden rounded-md border border-border bg-background/80 backdrop-blur">
        <Button
          size="icon"
          variant="ghost"
          aria-label="Zoom in"
          className="size-10 rounded-none"
          onClick={onZoomIn}
        >
          <Plus className="size-5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          aria-label="Zoom out"
          className="size-10 rounded-none border-t border-border"
          onClick={onZoomOut}
        >
          <Minus className="size-5" />
        </Button>
      </div>

      <Button
        size="icon"
        variant="secondary"
        aria-label="My location"
        title="My location"
        className="size-10 border border-border bg-background/80 backdrop-blur hover:bg-accent"
        onClick={onLocate}
        disabled={isLocating}
      >
        {isLocating ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <Crosshair className="size-5" />
        )}
      </Button>

      <Button
        size="icon"
        variant="secondary"
        aria-label="Reset view to selected river"
        title="Reset view"
        className="size-10 border border-border bg-background/80 backdrop-blur hover:bg-accent"
        onClick={onReset}
      >
        <RotateCcw className="size-5" />
      </Button>
    </div>
  );
}
