import { createFileRoute } from "@tanstack/react-router";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { Panel, PanelHeader } from "@/components/jaldrishti/panel";
import { Progress } from "@/components/ui/progress";
import { safeZones } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/safe-zones")({
  head: () => ({
    meta: [
      { title: "Safe Zones — JalDrishti" },
      {
        name: "description",
        content:
          "Relief shelter capacity, current occupancy and distance from at-risk colonies in Jalgaon.",
      },
      { property: "og:title", content: "Safe Zones — JalDrishti" },
      {
        property: "og:description",
        content: "Active relief shelters with live occupancy and distances.",
      },
    ],
  }),
  component: SafeZones,
});

function SafeZones() {
  return (
    <DashboardShell>
      <PageHeader title="Safe Zones" subtitle="Government-designated relief shelters" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {safeZones.map((z) => (
          <Panel key={z.name}>
            <PanelHeader title={z.name} />
            <div className="space-y-3 p-4">
              <p className="text-sm text-muted-foreground">{z.distance} from river bank</p>
              <Progress value={(z.occupied / z.capacity) * 100} />
              <p className="text-sm font-semibold">
                {z.occupied} / {z.capacity} occupied
              </p>
            </div>
          </Panel>
        ))}
      </div>
    </DashboardShell>
  );
}
