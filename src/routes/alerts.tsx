import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { Panel, PanelHeader, RiskBadge } from "@/components/jaldrishti/panel";
import { Button } from "@/components/ui/button";
import { alerts, riskLabel } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Flood Alerts — JalDrishti" },
      {
        name: "description",
        content:
          "Active flood alerts for Jalgaon wards with severity, timestamps and acknowledgement actions.",
      },
      { property: "og:title", content: "Flood Alerts — JalDrishti" },
      {
        property: "og:description",
        content: "Active severe, high and moderate flood alerts for the district.",
      },
    ],
  }),
  component: Alerts,
});

function Alerts() {
  return (
    <DashboardShell>
      <PageHeader
        title="Alerts"
        subtitle="Issued by the District Flood Control Room"
        action={
          <Button
            variant="destructive"
            onClick={() => toast.success("Siren alert broadcast to all wards")}
          >
            Broadcast siren
          </Button>
        }
      />
      <Panel>
        <PanelHeader title="Alert Feed" />
        <ul className="divide-y divide-border">
          {alerts.map((a) => (
            <li key={a.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {a.title}
                  <RiskBadge level={a.level}>{riskLabel[a.level]}</RiskBadge>
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">{a.body}</p>
                <p className="mt-2 text-[0.68rem] text-muted-foreground">
                  {a.id} · {a.time}
                </p>
              </div>
              <Button
                variant="secondary"
                className="shrink-0"
                onClick={() => toast.success(`${a.id} acknowledged`)}
              >
                Acknowledge
              </Button>
            </li>
          ))}
        </ul>
      </Panel>
    </DashboardShell>
  );
}
