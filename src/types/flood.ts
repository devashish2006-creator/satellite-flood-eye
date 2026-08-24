import type { LatLng } from "@/types/river";

export type Severity = "severe" | "high" | "moderate" | "safe";

export type RiskZone = {
  id: string;
  name: string;
  severity: Severity;
  coordinates: LatLng[];
  eta?: string;
};

export type SafeZone = {
  id: string;
  name: string;
  position: LatLng;
  capacity: number;
  distanceKm: number;
};

export type EvacuationRoute = {
  id: string;
  name: string;
  coordinates: LatLng[];
  distanceKm: number;
};

export type FlowSegment = {
  id: string;
  coordinates: LatLng[];
  direction: "forward" | "reverse";
};

export type FlowData = {
  segments: FlowSegment[];
  velocityMs: number;
  headingDeg: number;
};

export type MonitoringStation = {
  id: string;
  name: string;
  position: LatLng;
  status: "online" | "warning" | "offline";
  waterLevel?: number;
  rainfall?: number;
  flowRate?: number;
};

export interface FloodDataProvider {
  getRiskZones(anchor: LatLng, riverId: string): Promise<RiskZone[]>;
  getSafeZones(anchor: LatLng, riverId: string): Promise<SafeZone[]>;
  getEvacuationRoutes(anchor: LatLng, riverId: string): Promise<EvacuationRoute[]>;
  getFlowData(anchor: LatLng, riverId: string): Promise<FlowData>;
  getMonitoringStations(anchor: LatLng, riverId: string): Promise<MonitoringStation[]>;
}
