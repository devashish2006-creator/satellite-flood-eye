import { Bell, Cloud, MapPin, Radio } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { alerts, riskTextClass } from "@/lib/jaldrishti-data";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/95 px-3 backdrop-blur sm:px-5">
      <SidebarTrigger className="size-9 shrink-0" />

      <div className="hidden shrink-0 items-center gap-2 rounded-full border border-safe/40 bg-safe/10 px-3 py-1.5 sm:flex">
        <Radio className="size-3.5 text-safe" />
        <span className="text-[0.68rem] font-bold tracking-[0.12em] text-safe uppercase">
          Live Monitoring
        </span>
      </div>

      <div className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
        <MapPin className="size-4 shrink-0" />
        <span className="truncate">Jalgaon, Maharashtra, India</span>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
        <div className="hidden items-center gap-2 text-sm sm:flex">
          <Cloud className="size-4 text-muted-foreground" />
          <span className="font-semibold">26°C</span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="relative size-9"
            >
              <Bell className="size-[18px]" />
              <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-severe text-[0.55rem] font-bold text-destructive-foreground">
                3
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Recent alerts</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {alerts.slice(0, 3).map((a) => (
              <DropdownMenuItem
                key={a.id}
                className="flex-col items-start gap-1"
                onClick={() => toast.info(a.title, { description: a.body })}
              >
                <span className={`text-xs font-semibold ${riskTextClass[a.level]}`}>
                  {a.title}
                </span>
                <span className="text-[0.7rem] text-muted-foreground">{a.time}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Menu" className="size-9">
              <span className="flex flex-col gap-1">
                <span className="block h-0.5 w-4 rounded bg-foreground" />
                <span className="block h-0.5 w-4 rounded bg-foreground" />
                <span className="block h-0.5 w-4 rounded bg-foreground" />
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Control Room</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => toast.success("Data refreshed from satellite feed")}>
              Refresh satellite feed
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.success("Sync started with IMD gauges")}>
              Sync IMD gauges
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.info("Signed in as District Control Officer")}>
              Account
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
