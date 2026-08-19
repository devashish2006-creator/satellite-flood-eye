import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { Panel, PanelHeader } from "@/components/jaldrishti/panel";
import { RainfallForecastPanel } from "@/components/jaldrishti/dashboard-panels";
import { rainfallSeries } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/rainfall-data")({
  head: () => ({
    meta: [
      { title: "Rainfall Data — JalDrishti" },
      {
        name: "description",
        content:
          "Weekly rainfall accumulation and short-range forecast for the Jalgaon catchment.",
      },
      { property: "og:title", content: "Rainfall Data — JalDrishti" },
      {
        property: "og:description",
        content: "Weekly rainfall totals and hourly forecast for the Tapi catchment.",
      },
    ],
  }),
  component: RainfallData,
});

function RainfallData() {
  return (
    <DashboardShell>
      <PageHeader
        title="Rainfall Data"
        subtitle="Catchment-wide accumulation from IMD gauges and satellite retrievals"
      />
      <div className="space-y-4">
        <Panel>
          <PanelHeader title="Weekly Rainfall (mm)" />
          <div className="h-[320px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rainfallSeries}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                  }}
                />
                <Bar dataKey="mm" fill="var(--water)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <RainfallForecastPanel />
      </div>
    </DashboardShell>
  );
}
