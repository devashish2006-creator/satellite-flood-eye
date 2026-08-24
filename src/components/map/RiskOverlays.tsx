import { useEffect } from "react";

import { severityColor, tokenColor } from "@/lib/map-utils";
import type { EvacuationRoute, FlowData, RiskZone, SafeZone } from "@/types/flood";

/**
 * Geographic flood-intelligence overlays (lat/lng based).
 * Renders nothing in the DOM — it manages Google Maps objects imperatively
 * and cleans them up on unmount / data change.
 */
export function RiskOverlays({
  map,
  visible,
  riskZones,
  flowData,
  evacuationRoutes,
  safeZones,
}: {
  map: google.maps.Map | null;
  visible: boolean;
  riskZones: RiskZone[];
  flowData: FlowData | null;
  evacuationRoutes: EvacuationRoute[];
  safeZones: SafeZone[];
}) {
  // Risk polygons
  useEffect(() => {
    if (!map) return;
    const polygons = riskZones.map(
      (zone) =>
        new google.maps.Polygon({
          map,
          paths: zone.coordinates,
          fillColor: severityColor(zone.severity),
          fillOpacity: zone.severity === "safe" ? 0.2 : 0.28,
          strokeColor: severityColor(zone.severity),
          strokeOpacity: 0.95,
          strokeWeight: 2,
          clickable: false,
          zIndex: zone.severity === "safe" ? 1 : 2,
          visible,
        }),
    );
    return () => polygons.forEach((p) => p.setMap(null));
  }, [map, riskZones, visible]);

  // Zone labels
  useEffect(() => {
    if (!map) return;
    const markers = riskZones.map((zone) => {
      const bounds = new google.maps.LatLngBounds();
      zone.coordinates.forEach((c) => bounds.extend(c));
      return new google.maps.Marker({
        map,
        position: bounds.getCenter(),
        clickable: false,
        visible,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 5,
          fillColor: severityColor(zone.severity),
          fillOpacity: 1,
          strokeColor: "#0b1220",
          strokeWeight: 2,
        },
        label: {
          text: zone.name,
          color: "#f8fafc",
          fontSize: "12px",
          fontWeight: "600",
          className: "jd-map-label",
        },
      });
    });
    return () => markers.forEach((m) => m.setMap(null));
  }, [map, riskZones, visible]);

  // Animated water-flow polylines
  useEffect(() => {
    if (!map || !flowData) return;
    const water = tokenColor("water", "#38bdf8");
    const lines = flowData.segments.map((seg) => {
      const coords =
        seg.direction === "reverse" ? [...seg.coordinates].reverse() : seg.coordinates;
      return new google.maps.Polyline({
        map,
        path: coords,
        strokeColor: water,
        strokeOpacity: 0,
        visible,
        zIndex: 4,
        icons: [
          {
            icon: {
              path: "M 0,-1 0,1",
              strokeColor: water,
              strokeOpacity: 0.95,
              strokeWeight: 4,
              scale: 3,
            },
            offset: "0",
            repeat: "22px",
          },
          {
            icon: {
              path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
              strokeColor: water,
              fillColor: water,
              fillOpacity: 1,
              scale: 3,
            },
            offset: "0%",
            repeat: "18%",
          },
        ],
      });
    });

    let count = 0;
    const timer = window.setInterval(() => {
      count = (count + 1) % 200;
      lines.forEach((line) => {
        const icons = line.get("icons") as google.maps.IconSequence[];
        if (icons[0]) icons[0].offset = `${count / 2}px`;
        if (icons[1]) icons[1].offset = `${count / 2}%`;
        line.set("icons", icons);
      });
    }, 60);

    return () => {
      window.clearInterval(timer);
      lines.forEach((l) => l.setMap(null));
    };
  }, [map, flowData, visible]);

  // Evacuation routes + safe zone markers
  useEffect(() => {
    if (!map) return;
    const safe = tokenColor("safe", "#22c55e");
    const lines = evacuationRoutes.map(
      (route) =>
        new google.maps.Polyline({
          map,
          path: route.coordinates,
          strokeColor: safe,
          strokeOpacity: 0,
          visible,
          zIndex: 5,
          icons: [
            {
              icon: {
                path: "M 0,-1 0,1",
                strokeColor: safe,
                strokeOpacity: 1,
                strokeWeight: 4,
                scale: 4,
              },
              offset: "0",
              repeat: "18px",
            },
          ],
        }),
    );

    const markers = safeZones.map(
      (zone) =>
        new google.maps.Marker({
          map,
          position: zone.position,
          visible,
          zIndex: 6,
          title: `${zone.name} — capacity ${zone.capacity}`,
          icon: {
            path: "M 12 3 2 11 h 3 v 9 h 6 v -6 h 2 v 6 h 6 v -9 h 3 z",
            fillColor: safe,
            fillOpacity: 1,
            strokeColor: "#0b1220",
            strokeWeight: 1.5,
            scale: 1.4,
            anchor: new google.maps.Point(12, 12),
          },
          label: {
            text: `${zone.name} · ${zone.distanceKm} km`,
            color: "#f8fafc",
            fontSize: "12px",
            fontWeight: "600",
            className: "jd-map-label",
          },
        }),
    );

    return () => {
      lines.forEach((l) => l.setMap(null));
      markers.forEach((m) => m.setMap(null));
    };
  }, [map, evacuationRoutes, safeZones, visible]);

  return null;
}
