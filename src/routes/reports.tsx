import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { toast } from "sonner";

import { DashboardShell, PageHeader } from "@/components/jaldrishti/dashboard-shell";
import { Panel, PanelHeader } from "@/components/jaldrishti/panel";
import { Button } from "@/components/ui/button";
import { reports } from "@/lib/jaldrishti-data";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — JalDrishti" },
      {
        name: "description",
        content:
          "Downloadable flood assessment reports, hydrology summaries and satellite change-detection sets.",
      },
      { property: "og:title", content: "Reports — JalDrishti" },
      {
        property: "og:description",
        content: "Flood assessment and hydrology reports for the Tapi basin.",
      },
    ],
  }),
  component: Reports,
});

function Reports() {
  return (
    <DashboardShell>
      <PageHeader title="Reports" subtitle="Archive of generated assessments and datasets" />
      <Panel>
        <PanelHeader title="Available Documents" />
        <ul className="divide-y divide-border">
          {reports.map((r) => (
            <li key={r.name} className="flex items-center gap-3 px-4 py-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary">
                <FileText className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{r.name}</p>
                <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
                  {r.type} · {r.size}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="shrink-0 gap-2"
                onClick={() => toast.success(`Downloading ${r.name}`)}
              >
                <Download className="size-4" />
                Download
              </Button>
            </li>
          ))}
        </ul>
      </Panel>
    </DashboardShell>
  );
}
