import { useCallback, useEffect, useRef, useState } from "react";

import { searchPlaces } from "@/lib/river-search";
import type { RiverSearchResult } from "@/types/river";

export function useRiverSearch(
  enabled: boolean,
  getBias: () => { center: google.maps.LatLngLiteral; radiusKm: number } | undefined,
) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<RiverSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const requestId = useRef(0);

  const reset = useCallback(() => {
    setSearchQuery("");
    setSearchResults([]);
    setSearchError(null);
    setIsSearching(false);
    requestId.current += 1;
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!enabled || q.length < 3) {
      setSearchResults([]);
      setSearchError(null);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const id = ++requestId.current;
    const timer = setTimeout(() => {
      searchPlaces(q, getBias())
        .then((results) => {
          if (id !== requestId.current) return;
          setSearchResults(results);
          setSearchError(results.length ? null : "No matching river or location found.");
        })
        .catch((e: unknown) => {
          if (id !== requestId.current) return;
          console.error("Places search failed", e);
          setSearchResults([]);
          setSearchError("Unable to search locations. Please try again.");
        })
        .finally(() => {
          if (id === requestId.current) setIsSearching(false);
        });
    }, 400);

    return () => clearTimeout(timer);
    // getBias is a stable ref-reader from the caller
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, enabled]);

  return {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    searchError,
    reset,
  };
}
