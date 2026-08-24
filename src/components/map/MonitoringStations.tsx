import { useEffect } from "react";

import { tokenColor } from "@/lib/map-utils";
import type { MonitoringStation } from "@/types/flood";

const STATUS_TOKEN: Record<MonitoringStation["status"], string> = {
  online: "safe",
  warning: "high",
  offline: "muted-foreground",
};

export function MonitoringStations({
  map,
  stations,
  onSelect,
}: {
  map: google.maps.Map | null;
  stations: MonitoringStation[];
  onSelect: (station: MonitoringStation) => void;
}) {
  useEffect(() => {
    if (!map) return;

    const markers = stations.map((station) => {
      const color = tokenColor(STATUS_TOKEN[station.status], "#94a3b8");
      const marker = new google.maps.Marker({
        map,
        position: station.position,
        title: station.name,
        zIndex: 8,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: color,
          fillOpacity: station.status === "offline" ? 0.55 : 1,
          strokeColor: "#e2e8f0",
          strokeWeight: 2,
        },
      });
      marker.addListener("click", () => onSelect(station));
      return marker;
    });

    // Subtle pulse for live stations (scale oscillation, cheap and smooth).
    let t = 0;
    const timer = window.setInterval(() => {
      t += 0.15;
      markers.forEach((marker, i) => {
        const station = stations[i];
        if (!station || station.status === "offline") return;
        const icon = marker.getIcon() as google.maps.Symbol;
        marker.setIcon({ ...icon, scale: 8 + Math.sin(t) * 2 });
      });
    }, 120);

    return () => {
      window.clearInterval(timer);
      markers.forEach((m) => {
        google.maps.event.clearInstanceListeners(m);
        m.setMap(null);
      });
    };
  }, [map, stations, onSelect]);

  return null;
}
