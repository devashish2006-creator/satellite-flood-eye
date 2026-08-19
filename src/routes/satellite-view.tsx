import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { FloodMap } from "@/components/jaldrishti/flood-map";
import { Panel, PanelHeader } from "@/components/jaldrishti/panel";
import { Button } from "@/components/ui/button";

const passes = [
  { id: "Sentinel-2 L2A", time: "10 May 2025, 10:32 AM", cloud: "12%" },
  { id: "Sentinel-1 SAR", time: "10 May 2025, 04:18 AM", cloud: "—" },
  { id: "Landsat-9 OLI", time: "09 May 2025, 11:04 AM", cloud: "38%" },
];

export const Route = createFileRoute("/satellite-view")({
  head: () => ({
    meta: [
      { title: "Satellite View — JalDrishti" },
      {
        name: "description",
        content:
          "Compare satellite passes over the Tapi basin with flood-risk overlays and cloud-cover metadata.",
      },
      { property: "og:title", content: "Satellite View — JalDrishti" },
      {
        property: "og:description",
        content: "Sentinel and Landsat passes with flood overlays for the Jalgaon district.",
      },
    ],
  }),
  component: SatelliteView;
});

function SatelliteView() {
  const [active, setActive] = useState(passes[0]!.id);

  return (
    <DashboardShell>
      <PageHeader
        title="Satellite View"
        subtitle="Latest optical and radar passes over the Tapi basin"
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <FloodMap variant="compact" className="aspect-[4/3] w-full xl:aspect-[16/10]" />
        <Panel>
          <PanelHeader title="Available Passes" />
          <ul className="divide-y divide-border">
            {passes.map((p) => (
              <li key={p.id} className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => setActive(p.id)}
                  className="w-full text-left"
                >
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    {p.id}
                    {active === p.id && (
                      <span className="rounded bg-primary px-1.5 py-0.5 text-[0.6rem] font-bold text-primary-foreground">
                        ACTIVE
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-[0.7rem] text-muted-foreground">
                    {p.time} · Cloud {p.cloud}
                  </p>
                </button>
              </li>
            ))}
          </ul>
          <div className="p-3">
            <Button variant="secondary" className="w-full">
              Request new tasking
            </Button>
          </div>
        </Panel>
      </div>
    </DashboardShell>
  );
}
