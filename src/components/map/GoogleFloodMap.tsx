import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { MapCompass, MapControls } from "@/components/map/MapControls";
import { MapLegend } from "@/components/map/MapLegend";
import { MonitoringStations } from "@/components/map/MonitoringStations";
import { RiskOverlays } from "@/components/map/RiskOverlays";
import { RiverInfoCard } from "@/components/map/RiverInfoCard";
import { RiverSearch } from "@/components/map/RiverSearch";
import { StationCard } from "@/components/map/StationCard";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import { useRiverSearch } from "@/hooks/useRiverSearch";
import { useSelectedRiver, setSelectedRiver } from "@/hooks/useSelectedRiver";
import { useUserLocation } from "@/hooks/useUserLocation";
import { floodDataProvider } from "@/lib/flood-data-provider";
import { DARK_MAP_STYLES, tokenColor, zoomForResult } from "@/lib/map-utils";
import { cn } from "@/lib/utils";
import type {
  EvacuationRoute,
  FlowData,
  MonitoringStation,
  RiskZone,
  SafeZone,
} from "@/types/flood";
import type { RiverSearchResult } from "@/types/river";

type MapVariant = "full" | "compact";

export function GoogleFloodMap({
  variant = "full",
  className,
}: {
  variant?: MapVariant;
  className?: string;
}) {
  const { status, error: mapsError } = useGoogleMaps();
  const river = useSelectedRiver();

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const riverMarkerRef = useRef<google.maps.Marker | null>(null);
  const userMarkerRef = useRef<google.maps.Marker | null>(null);
  const userCircleRef = useRef<google.maps.Circle | null>(null);

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [showRisk, setShowRisk] = useState(true);
  const [station, setStation] = useState<MonitoringStation | null>(null);

  const [riskZones, setRiskZones] = useState<RiskZone[]>([]);
  const [flowData, setFlowData] = useState<FlowData | null>(null);
  const [routes, setRoutes] = useState<EvacuationRoute[]>([]);
  const [safeZones, setSafeZones] = useState<SafeZone[]>([]);
  const [stations, setStations] = useState<MonitoringStation[]>([]);

  const getBias = useCallback(() => {
    const center = mapRef.current?.getCenter();
    if (!center) return undefined;
    return { center: { lat: center.lat(), lng: center.lng() }, radiusKm: 40 };
  }, []);

  const search = useRiverSearch(status === "ready", getBias);

  // Initialise the map exactly once per mount.
  useEffect(() => {
    if (status !== "ready" || !containerRef.current || mapRef.current) return;
    let cancelled = false;

    void (async () => {
      const { Map } = (await google.maps.importLibrary("maps")) as google.maps.MapsLibrary;
      if (cancelled || !containerRef.current) return;

      const instance = new Map(containerRef.current, {
        center: river.location,
        zoom: river.zoom,
        mapTypeId: "hybrid",
        styles: DARK_MAP_STYLES,
        disableDefaultUI: true,
        zoomControl: false,
        gestureHandling: "greedy",
        clickableIcons: false,
        keyboardShortcuts: false,
        backgroundColor: "#0b1220",
      });
      mapRef.current = instance;
      setMap(instance);
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  // Camera + river marker follow the selected place.
  useEffect(() => {
    if (!map) return;
    map.panTo(river.location);
    map.setZoom(river.zoom);

    riverMarkerRef.current?.setMap(null);
    riverMarkerRef.current = new google.maps.Marker({
      map,
      position: river.location,
      zIndex: 10,
      title: river.name,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 9,
        fillColor: tokenColor("water", "#38bdf8"),
        fillOpacity: 1,
        strokeColor: "#f8fafc",
        strokeWeight: 3,
      },
      label: {
        text: river.name,
        color: "#f8fafc",
        fontSize: "13px",
        fontWeight: "700",
        className: "jd-map-label",
      },
    });

    return () => riverMarkerRef.current?.setMap(null);
  }, [map, river]);

  // Load flood intelligence for the selected river.
  useEffect(() => {
    let active = true;
    const anchor = river.location;
    void (async () => {
      const [zones, flow, evac, safe, stns] = await Promise.all([
        floodDataProvider.getRiskZones(anchor, river.id),
        floodDataProvider.getFlowData(anchor, river.id),
        floodDataProvider.getEvacuationRoutes(anchor, river.id),
        floodDataProvider.getSafeZones(anchor, river.id),
        floodDataProvider.getMonitoringStations(anchor, river.id),
      ]);
      if (!active) return;
      setRiskZones(zones);
      setFlowData(flow);
      setRoutes(evac);
      setSafeZones(safe);
      setStations(stns);
      setStation(null);
    })();
    return () => {
      active = false;
    };
  }, [river]);

  const { locate, isLocating } = useUserLocation();

  const handleLocate = useCallback(async () => {
    const result = await locate();
    const instance = mapRef.current;
    if (!result || !instance) return;

    userMarkerRef.current?.setMap(null);
    userCircleRef.current?.setMap(null);

    userMarkerRef.current = new google.maps.Marker({
      map: instance,
      position: result.position,
      zIndex: 12,
      title: "Your location",
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 7,
        fillColor: "#3b82f6",
        fillOpacity: 1,
        strokeColor: "#f8fafc",
        strokeWeight: 3,
      },
    });
    userCircleRef.current = new google.maps.Circle({
      map: instance,
      center: result.position,
      radius: result.accuracy,
      fillColor: "#3b82f6",
      fillOpacity: 0.14,
      strokeColor: "#3b82f6",
      strokeOpacity: 0.5,
      strokeWeight: 1,
      clickable: false,
    });

    instance.panTo(result.position);
    instance.setZoom(14);
    toast.success("Centred on your current location");
  }, [locate]);

  useEffect(
    () => () => {
      userMarkerRef.current?.setMap(null);
      userCircleRef.current?.setMap(null);
    },
    [],
  );

  const handleSelectResult = useCallback(
    (result: RiverSearchResult) => {
      setSelectedRiver({
        id: result.id,
        name: result.name,
        ...(result.formattedAddress ? { formattedAddress: result.formattedAddress } : {}),
        location: result.location,
        zoom: zoomForResult(result),
      });
      search.reset();
      toast.success(`Monitoring ${result.name}`, {
        ...(result.formattedAddress ? { description: result.formattedAddress } : {}),
      });
    },
    [search],
  );

  if (status === "error") {
    return (
      <div
        className={cn(
          "grid place-items-center rounded-xl border border-border bg-card p-6 shadow-panel",
          className,
        )}
      >
        <div className="max-w-sm text-center">
          <AlertTriangle className="mx-auto size-8 text-high" />
          <h2 className="mt-3 text-base font-bold">Unable to load live map</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Please check your Google Maps API configuration.
          </p>
          <ul className="mx-auto mt-3 w-fit space-y-1 text-left text-xs text-muted-foreground">
            <li>• Maps JavaScript API</li>
            <li>• Places API</li>
            <li>• Places API (New)</li>
          </ul>
          {mapsError && <p className="mt-3 text-[0.7rem] text-muted-foreground/80">{mapsError}</p>}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card shadow-panel",
        className,
      )}
    >
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />

      {status === "loading" && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-background/70 text-sm text-muted-foreground backdrop-blur">
          Loading live satellite map…
        </div>
      )}

      <RiskOverlays
        map={map}
        visible={showRisk}
        riskZones={riskZones}
        flowData={flowData}
        evacuationRoutes={routes}
        safeZones={safeZones}
      />
      <MonitoringStations map={map} stations={showRisk ? stations : []} onSelect={setStation} />

      <MapCompass />

      <div className="absolute top-4 left-1/2 z-10 -translate-x-1/2 sm:left-20 sm:translate-x-0">
        <RiverSearch
          query={search.searchQuery}
          onQueryChange={search.setSearchQuery}
          results={search.searchResults}
          isSearching={search.isSearching}
          error={search.searchError}
          onSelect={handleSelectResult}
          onClear={search.reset}
          disabled={status !== "ready"}
        />
      </div>

      <MapControls
        showRisk={showRisk}
        onToggleRisk={() => {
          setShowRisk((v) => {
            toast.info(v ? "Risk layers hidden" : "Risk layers visible");
            return !v;
          });
        }}
        onZoomIn={() => mapRef.current?.setZoom((mapRef.current.getZoom() ?? 12) + 1)}
        onZoomOut={() => mapRef.current?.setZoom((mapRef.current.getZoom() ?? 12) - 1)}
        onLocate={() => void handleLocate()}
        onReset={() => {
          mapRef.current?.panTo(river.location);
          mapRef.current?.setZoom(river.zoom);
          toast.info(`View reset to ${river.name}`);
        }}
        isLocating={isLocating}
      />

      {variant === "full" && (
        <RiverInfoCard
          river={river}
          monitoring={showRisk}
          className="absolute top-20 right-4 z-10 hidden sm:block"
        />
      )}

      {station && (
        <StationCard
          station={station}
          onClose={() => setStation(null)}
          className="absolute bottom-14 right-4 z-10"
        />
      )}

      {variant === "full" && <MapLegend className="absolute bottom-14 left-4 z-10" />}
    </div>
  );
}
