import { Loader2, MapPin, Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { RiverSearchResult } from "@/types/river";

export function RiverSearch({
  query,
  onQueryChange,
  results,
  isSearching,
  error,
  onSelect,
  onClear,
  disabled,
  className,
}: {
  query: string;
  onQueryChange: (v: string) => void;
  results: RiverSearchResult[];
  isSearching: boolean;
  error: string | null;
  onSelect: (result: RiverSearchResult) => void;
  onClear: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const showPanel = query.trim().length >= 3 && (isSearching || !!error || results.length > 0);

  return (
    <div className={cn("w-[min(22rem,calc(100vw-6rem))]", className)}>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          disabled={disabled}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search river, location or water body…"
          aria-label="Search river, location or water body"
          className="h-11 border-border bg-background/85 pr-9 pl-9 text-sm shadow-panel backdrop-blur placeholder:text-muted-foreground/80"
        />
        {query.length > 0 && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={onClear}
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {showPanel && (
        <div className="mt-2 max-h-72 overflow-y-auto rounded-lg border border-border bg-background/95 p-1 shadow-panel backdrop-blur">
          {isSearching && (
            <p className="flex items-center gap-2 px-3 py-2.5 text-xs text-muted-foreground">
              <Loader2 className="size-3.5 animate-spin" />
              Searching…
            </p>
          )}
          {!isSearching && error && (
            <p className="px-3 py-2.5 text-xs text-muted-foreground">{error}</p>
          )}
          {!isSearching &&
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelect(r)}
                className="flex w-full items-start gap-2.5 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-accent"
              >
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-water" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-foreground">
                    {r.name}
                  </span>
                  {r.formattedAddress && (
                    <span className="block truncate text-[0.7rem] text-muted-foreground">
                      {r.formattedAddress}
                    </span>
                  )}
                </span>
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
