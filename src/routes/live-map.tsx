import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { FloodMap } from "@/components/jaldrishti/flood-map";
import { ImpactZonesPanel, WaterFlowPanel } from "@/components/jaldrishti/dashboard-panels";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/live-map")({
  head: () => ({
    meta: [
      { title: "Live Flood Map — JalDrishti" },
      {
        name: "description",
        content:
          "Live interactive flood map with animated water-flow arrows, risk polygons, village markers and evacuation routes.",
      },
      { property: "og:title", content: "Live Flood Map — JalDrishti" },
      {
        property: "og:description",
        content: "Animated river flow, flood-risk zones and safe zones in real time.",
      },
    ],
  }),
  component: LiveMap,
});

function LiveMap() {
  return (
    <DashboardShell>
      <PageHeader
        title="Live Map"
        subtitle="Real-time inundation overlay refreshed every 5 minutes"
        action={
          <Button onClick={() => toast.success("Map layers refreshed")}>Refresh layers</Button>
        }
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <FloodMap className="aspect-[4/3] w-full xl:aspect-[16/10]" />
        <aside className="min-w-0 space-y-4">
          <ImpactZonesPanel />
          <WaterFlowPanel />
        </aside>
      </div>
    </DashboardShell>
  );
}
