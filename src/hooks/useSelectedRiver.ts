import { useSyncExternalStore } from "react";

import { DEFAULT_RIVER } from "@/lib/flood-demo-data";
import type { SelectedRiver } from "@/types/river";

/**
 * Tiny global store so the map and the top header share the selected river
 * without threading props through every route.
 */
let current: SelectedRiver = DEFAULT_RIVER;
const listeners = new Set<() => void>();

export function setSelectedRiver(river: SelectedRiver) {
  current = river;
  listeners.forEach((l) => l());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => current;

export function useSelectedRiver(): SelectedRiver {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
