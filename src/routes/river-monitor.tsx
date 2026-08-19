import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { Panel, PanelHeader } from "@/components/jaldrishti/panel";
import { RealtimeParametersPanel } from "@/components/jaldrishti/dashboard-panels";
import { riverLevelSeries } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/river-monitor")({
  head: () => ({
    meta: [
      { title: "River Monitor — JalDrishti" },
      {
        name: "description",
        content:
          "Gauge readings, danger thresholds and 24-hour river level trend for the Tapi river at Jalgaon.",
      },
      { property: "og:title", content: "River Monitor — JalDrishti" },
      {
        property: "og:description",
        content: "Live river level trend against the danger threshold.",
      },
    ],
  }),
  component: RiverMonitor,
});

function RiverMonitor() {
  return (
    <DashboardShell>
      <PageHeader
        title="River Monitor"
        subtitle="Tapi river gauge — Jalgaon station (JLG-04)"
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Panel className="min-w-0">
          <PanelHeader title="River Level vs Danger Threshold (24h)" />
          <div className="h-[340px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={riverLevelSeries}>
                <defs>
                  <linearGradient id="lvl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--water)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--water)" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} unit=" m" />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    color: "var(--popover-foreground)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="level"
                  stroke="var(--water)"
                  strokeWidth={2}
                  fill="url(#lvl)"
                />
                <Line
                  type="monotone"
                  dataKey="threshold"
                  stroke="var(--severe)"
                  strokeDasharray="6 6"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <RealtimeParametersPanel />
      </div>
    </DashboardShell>
  );
}
