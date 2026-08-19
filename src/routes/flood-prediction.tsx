import { createFileRoute } from "@tanstack/react-router";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { Panel, PanelHeader, RiskBadge } from "@/components/jaldrishti/panel";
import { OverallRiskPanel } from "@/components/jaldrishti/dashboard-panels";
import { impactZones, riskLabel } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/flood-prediction")({
  head: () => ({
    meta: [
      { title: "Flood Prediction — JalDrishti" },
      {
        name: "description",
        content:
          "AI model output for every predicted impact zone with estimated arrival times and confidence.",
      },
      { property: "og:title", content: "Flood Prediction — JalDrishti" },
      {
        property: "og:description",
        content: "Predicted impact zones with arrival times from the JalDrishti AI model.",
      },
    ],
  }),
  component: FloodPrediction,
});

function FloodPrediction() {
  return (
    <DashboardShell>
      <PageHeader
        title="Flood Prediction"
        subtitle="AI Model v2.4 · 94.6% confidence · 6-hour horizon"
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Panel className="min-w-0">
          <PanelHeader title="All Predicted Impact Zones" />
          <ul className="divide-y divide-border">
            {impactZones.map((z) => (
              <li key={z.name} className="flex items-center gap-3 px-4 py-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{z.name}</p>
                  <p className="mt-1 text-[0.7rem] text-muted-foreground">
                    Estimated Arrival: {z.eta}
                  </p>
                </div>
                <RiskBadge level={z.level}>{riskLabel[z.level]}</RiskBadge>
              </li>
            ))}
          </ul>
        </Panel>
        <OverallRiskPanel />
      </div>
    </DashboardShell>
  );
}
