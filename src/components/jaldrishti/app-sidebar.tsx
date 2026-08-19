import { Link, useRouterState } from "@tanstack/react-router";
import { Clock, Waves } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { navItems } from "@/lib/jaldrishti-data";

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <Sidebar collapsible="icon" className="border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow">
            <Waves className="size-5" />
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-lg leading-none font-extrabold tracking-tight">
                JalDrishti
              </p>
              <p className="mt-1 truncate text-[0.68rem] text-muted-foreground">
                Flood Intelligence Platform
              </p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navItems.map((item) => {
                const active = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.title}
                      className="h-11 rounded-lg data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-glow"
                    >
                      <Link to={item.url} className="flex items-center gap-3">
                        <item.icon className="size-[18px] shrink-0" />
                        <span className="truncate text-sm font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {!collapsed && (
        <SidebarFooter className="gap-3 p-3">
          <ClockCard />
          <div className="rounded-lg border border-sidebar-border bg-card p-3">
            <p className="text-xs font-semibold text-foreground">System Status</p>
            <p className="mt-2 flex items-center gap-2 text-[0.7rem] text-muted-foreground">
              <span className="size-2 rounded-full bg-safe" />
              All Systems Operational
            </p>
          </div>
        </SidebarFooter>
      )}
    </Sidebar>
  );
}

function ClockCard() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-sidebar-border bg-card p-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-foreground">
        <Clock className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">11:45:32 AM</p>
        <p className="truncate text-[0.68rem] text-muted-foreground">10 May 2025</p>
      </div>
    </div>
  );
}
