import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { Panel, PanelHeader } from "@/components/jaldrishti/panel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — JalDrishti" },
      {
        name: "description",
        content:
          "Configure alert thresholds, siren automation and satellite refresh cadence for the flood control room.",
      },
      { property: "og:title", content: "Settings — JalDrishti" },
      {
        property: "og:description",
        content: "Control-room preferences for alerts, sirens and data refresh.",
      },
    ],
  }),
  component: Settings,
});

function Settings() {
  const [siren, setSiren] = useState(true);
  const [sms, setSms] = useState(true);
  const [threshold, setThreshold] = useState([6.5]);

  return (
    <DashboardShell>
      <PageHeader title="Settings" subtitle="Control-room preferences and automation" />
      <Panel className="max-w-2xl">
        <PanelHeader title="Alerting" />
        <div className="space-y-6 p-4">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="siren">Automatic siren on severe risk</Label>
            <Switch id="siren" checked={siren} onCheckedChange={setSiren} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="sms">SMS broadcast to ward officers</Label>
            <Switch id="sms" checked={sms} onCheckedChange={setSms} />
          </div>
          <div>
            <Label>Danger level threshold — {threshold[0]} m</Label>
            <Slider
              className="mt-4"
              min={4}
              max={9}
              step={0.1}
              value={threshold}
              onValueChange={setThreshold}
            />
          </div>
          <Button onClick={() => toast.success("Settings saved")}>Save changes</Button>
        </div>
      </Panel>
    </DashboardShell>
  );
}
