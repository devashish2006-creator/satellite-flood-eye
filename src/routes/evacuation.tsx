import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { FloodMap } from "@/components/jaldrishti/flood-map";
import { Panel, PanelHeader } from "@/components/jaldrishti/panel";
import { Button } from "@/components/ui/button";
import { evacuationRoutes } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/evacuation")({
  head: () => ({
    meta: [
      { title: "Evacuation Routes — JalDrishti" },
      {
        name: "description",
        content:
          "Safest evacuation routes from at-risk colonies to active relief shelters, with distance and ETA.",
      },
      { property: "og:title", content: "Evacuation Routes — JalDrishti" },
      {
        property: "og:description",
        content: "Route guidance from flood-risk zones to the nearest safe zones.",
      },
    ],
  }),
  component: Evacuation,
});

function Evacuation() {
  return (
    <DashboardShell>
      <PageHeader
        title="Evacuation"
        subtitle="Recommended routes recomputed against live inundation"
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <FloodMap variant="compact" className="aspect-[4/3] w-full xl:aspect-[16/10]" />
        <Panel>
          <PanelHeader title="Active Routes" />
          <ul className="divide-y divide-border">
            {evacuationRoutes.map((r) => (
              <li key={r.from} className="px-4 py-4">
                <p className="text-sm font-semibold">
                  {r.from} → {r.to}
                </p>
                <p className="mt-1 text-[0.72rem] text-muted-foreground">
                  {r.distance} · ETA {r.eta} · {r.status}
                </p>
                <Button
                  variant="secondary"
                  className="mt-3 w-full"
                  onClick={() => toast.success(`Navigation started to ${r.to}`)}
                >
                  Start navigation
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </DashboardShell>
  );
}
