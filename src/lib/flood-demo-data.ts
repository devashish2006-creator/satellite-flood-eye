import type {
  EvacuationRoute,
  FlowData,
  MonitoringStation,
  RiskZone,
  SafeZone,
} from "@/types/flood";
import type { LatLng, SelectedRiver } from "@/types/river";

/**
 * Demo flood intelligence dataset.
 *
 * All geometry is expressed as lat/lng OFFSETS (in degrees) from the currently
 * selected river anchor, so the demo overlays follow whichever place the user
 * searches. Replace this module with a real API-backed provider later.
 */

export const DEFAULT_RIVER: SelectedRiver = {
  id: "demo-tapi-jalgaon",
  name: "Tapi River",
  formattedAddress: "Jalgaon, Maharashtra, India",
  location: { lat: 21.0577, lng: 75.5626 },
  zoom: 12,
};

type Offset = { dLat: number; dLng: number };

const ring = (offsets: Offset[]) => offsets;

const RISK_ZONES: Array<Omit<RiskZone, "coordinates"> & { offsets: Offset[] }> = [
  {
    id: "zone-severe",
    name: "Riverside Colony",
    severity: "severe",
    eta: "1h 20m",
    offsets: ring([
      { dLat: 0.004, dLng: -0.014 },
      { dLat: 0.011, dLng: -0.004 },
      { dLat: 0.008, dLng: 0.011 },
      { dLat: -0.001, dLng: 0.014 },
      { dLat: -0.006, dLng: 0.003 },
      { dLat: -0.003, dLng: -0.011 },
    ]),
  },
  {
    id: "zone-high",
    name: "Shivaji Nagar",
    severity: "high",
    eta: "2h 45m",
    offsets: ring([
      { dLat: 0.016, dLng: -0.03 },
      { dLat: 0.026, dLng: -0.012 },
      { dLat: 0.021, dLng: 0.014 },
      { dLat: 0.008, dLng: 0.022 },
      { dLat: -0.004, dLng: 0.026 },
      { dLat: -0.014, dLng: 0.008 },
      { dLat: -0.012, dLng: -0.018 },
    ]),
  },
  {
    id: "zone-moderate",
    name: "Khadki Village",
    severity: "moderate",
    eta: "4h 10m",
    offsets: ring([
      { dLat: 0.03, dLng: -0.05 },
      { dLat: 0.044, dLng: -0.02 },
      { dLat: 0.036, dLng: 0.026 },
      { dLat: 0.012, dLng: 0.042 },
      { dLat: -0.016, dLng: 0.044 },
      { dLat: -0.03, dLng: 0.012 },
      { dLat: -0.026, dLng: -0.032 },
    ]),
  },
  {
    id: "zone-safe",
    name: "Jalgaon Uplands",
    severity: "safe",
    offsets: ring([
      { dLat: -0.032, dLng: 0.05 },
      { dLat: -0.018, dLng: 0.072 },
      { dLat: -0.04, dLng: 0.086 },
      { dLat: -0.058, dLng: 0.066 },
      { dLat: -0.05, dLng: 0.046 },
    ]),
  },
];

const FLOW_OFFSETS: Offset[][] = [
  [
    { dLat: 0.05, dLng: -0.075 },
    { dLat: 0.03, dLng: -0.04 },
    { dLat: 0.012, dLng: -0.015 },
    { dLat: 0, dLng: 0 },
    { dLat: -0.012, dLng: 0.022 },
    { dLat: -0.026, dLng: 0.05 },
    { dLat: -0.05, dLng: 0.082 },
  ],
];

const STATIONS: Array<Omit<MonitoringStation, "position"> & { offset: Offset }> = [
  {
    id: "station-01",
    name: "Station #01 — Upstream Gauge",
    status: "online",
    waterLevel: 4.82,
    rainfall: 38,
    flowRate: 1245,
    offset: { dLat: 0.028, dLng: -0.038 },
  },
  {
    id: "station-02",
    name: "Station #02 — Bridge Gauge",
    status: "warning",
    waterLevel: 6.61,
    rainfall: 52,
    flowRate: 1810,
    offset: { dLat: 0.002, dLng: 0.004 },
  },
  {
    id: "station-03",
    name: "Station #03 — Downstream Gauge",
    status: "offline",
    waterLevel: undefined,
    rainfall: undefined,
    flowRate: undefined,
    offset: { dLat: -0.03, dLng: 0.056 },
  },
];

const SAFE_ZONES: Array<Omit<SafeZone, "position"> & { offset: Offset }> = [
  {
    id: "safe-01",
    name: "Government School",
    capacity: 480,
    distanceKm: 2.8,
    offset: { dLat: -0.04, dLng: 0.064 },
  },
];

const EVAC_OFFSETS: Offset[] = [
  { dLat: 0.004, dLng: -0.002 },
  { dLat: -0.008, dLng: 0.018 },
  { dLat: -0.024, dLng: 0.038 },
  { dLat: -0.04, dLng: 0.064 },
];

const at = (anchor: LatLng, o: Offset): LatLng => ({
  lat: anchor.lat + o.dLat,
  lng: anchor.lng + o.dLng,
});

export const demoRiskZones = (anchor: LatLng): RiskZone[] =>
  RISK_ZONES.map(({ offsets, ...zone }) => ({
    ...zone,
    coordinates: offsets.map((o) => at(anchor, o)),
  }));

export const demoFlowData = (anchor: LatLng): FlowData => ({
  velocityMs: 2.4,
  headingDeg: 118,
  segments: FLOW_OFFSETS.map((seg, i) => ({
    id: `flow-${i}`,
    direction: "forward" as const,
    coordinates: seg.map((o) => at(anchor, o)),
  })),
});

export const demoMonitoringStations = (anchor: LatLng): MonitoringStation[] =>
  STATIONS.map(({ offset, ...s }) => ({ ...s, position: at(anchor, offset) }));

export const demoSafeZones = (anchor: LatLng): SafeZone[] =>
  SAFE_ZONES.map(({ offset, ...s }) => ({ ...s, position: at(anchor, offset) }));

export const demoEvacuationRoutes = (anchor: LatLng): EvacuationRoute[] => [
  {
    id: "evac-01",
    name: "Riverside Colony → Government School",
    distanceKm: 2.8,
    coordinates: EVAC_OFFSETS.map((o) => at(anchor, o)),
  },
];
