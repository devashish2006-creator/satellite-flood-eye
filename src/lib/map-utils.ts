import type { Severity } from "@/types/flood";
import type { RiverSearchResult } from "@/types/river";

/** Resolve a CSS design token (e.g. --severe) to a concrete color string. */
export function tokenColor(token: string, fallback = "#38bdf8"): string {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(`--${token}`).trim();
  return v || fallback;
}

export const severityColor = (s: Severity) => tokenColor(s);

/**
 * Pick a sensible zoom from how large the Google viewport for the place is.
 * Local segment 12-14, regional 9-11, major feature 7-9.
 */
export function zoomForResult(result: RiverSearchResult): number {
  const span = result.viewportSpanKm;
  if (!span) return 12;
  if (span > 400) return 7;
  if (span > 200) return 8;
  if (span > 100) return 9;
  if (span > 50) return 10;
  if (span > 25) return 11;
  if (span > 10) return 12;
  return 13;
}

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Dark, low-chroma styling so Google's UI does not dominate the dashboard. */
export const DARK_MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "labels.text.fill", stylers: [{ color: "#cbd5e1" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0b1220" }] },
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
];
