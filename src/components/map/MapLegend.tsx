import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import { legendItems } from "@/lib/jaldrishti-data";
import { cn } from "@/lib/utils";

export function MapLegend({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        "w-52 rounded-lg border border-border bg-background/85 backdrop-blur",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase sm:pointer-events-none"
      >
        Legend
        <span className="sm:hidden">
          {open ? <ChevronDown className="size-3.5" /> : <ChevronUp className="size-3.5" />}
        </span>
      </button>
      <ul className={cn("space-y-2 border-t border-border px-3 py-2.5", !open && "hidden sm:block")}>
        {legendItems.map((item) => (
          <li key={item.label} className="flex items-center gap-2 text-[0.7rem]">
            <LegendGlyph kind={item.kind} token={item.token} />
            <span className="text-foreground/90">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LegendGlyph({ kind, token }: { kind: "swatch" | "arrow" | "dashed"; token: string }) {
  if (kind === "swatch") {
    return (
      <span
        className="size-3 shrink-0 rounded-[3px]"
        style={{ backgroundColor: `var(--${token})` }}
      />
    );
  }
  if (kind === "arrow") {
    return (
      <svg viewBox="0 0 24 10" className="h-2.5 w-4 shrink-0">
        <path d="M0 5h16" stroke="var(--water)" strokeWidth="2" />
        <path d="M16 1 L23 5 L16 9 Z" fill="var(--water)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 4" className="h-1 w-4 shrink-0">
      <path d="M0 2h24" stroke="var(--water)" strokeWidth="3" strokeDasharray="5 4" />
    </svg>
  );
}
