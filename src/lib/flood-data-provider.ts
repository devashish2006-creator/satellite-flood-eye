import {
  demoEvacuationRoutes,
  demoFlowData,
  demoMonitoringStations,
  demoRiskZones,
  demoSafeZones,
} from "@/lib/flood-demo-data";
import type { FloodDataProvider } from "@/types/flood";
import type { LatLng } from "@/types/river";

/**
 * Demo implementation. Swap for an `ApiFloodDataProvider` (same interface)
 * once a real flood-data backend exists — the map components stay unchanged.
 */
export class DemoFloodDataProvider implements FloodDataProvider {
  async getRiskZones(anchor: LatLng) {
    return demoRiskZones(anchor);
  }
  async getSafeZones(anchor: LatLng) {
    return demoSafeZones(anchor);
  }
  async getEvacuationRoutes(anchor: LatLng) {
    return demoEvacuationRoutes(anchor);
  }
  async getFlowData(anchor: LatLng) {
    return demoFlowData(anchor);
  }
  async getMonitoringStations(anchor: LatLng) {
    return demoMonitoringStations(anchor);
  }
}

export const floodDataProvider: FloodDataProvider = new DemoFloodDataProvider();
