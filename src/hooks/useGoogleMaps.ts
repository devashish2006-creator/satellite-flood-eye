import { useEffect, useState } from "react";

const CALLBACK = "__jalDrishtiMapsReady";

export function getMapsApiKey(): string | undefined {
  const env = import.meta.env as Record<string, string | undefined>;
  return (
    env["VITE_GOOGLE_MAPS_API_KEY"] ||
    env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"] ||
    undefined
  );
}

let loadPromise: Promise<void> | null = null;

/** Loads the Google Maps JS API exactly once (StrictMode / remount safe). */
function loadGoogleMaps(apiKey: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (loadPromise) return loadPromise;
  if (typeof window.google?.maps?.importLibrary === "function") {
    return (loadPromise = Promise.resolve());
  }

  loadPromise = new Promise<void>((resolve, reject) => {
    const w = window as unknown as Record<string, unknown>;
    w[CALLBACK] = () => resolve();

    const channel = (import.meta.env as Record<string, string | undefined>)[
      "VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"
    ];
    const script = document.createElement("script");
    const params = new URLSearchParams({
      key: apiKey,
      v: "weekly",
      loading: "async",
      libraries: "places,marker,geometry",
      callback: CALLBACK,
    });
    if (channel) params.set("channel", channel);
    script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
    script.async = true;
    script.onerror = () => {
      loadPromise = null;
      reject(new Error("Failed to load the Google Maps JavaScript API."));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
}

export type MapsStatus = "idle" | "loading" | "ready" | "error";

export function useGoogleMaps() {
  const apiKey = getMapsApiKey();
  const [status, setStatus] = useState<MapsStatus>(apiKey ? "loading" : "error");
  const [error, setError] = useState<string | null>(
    apiKey ? null : "Missing Google Maps API key (VITE_GOOGLE_MAPS_API_KEY).",
  );

  useEffect(() => {
    if (!apiKey) return;
    let active = true;
    setStatus("loading");
    loadGoogleMaps(apiKey)
      .then(() => {
        if (active) {
          setError(null);
          setStatus("ready");
        }
      })
      .catch((e: Error) => {
        if (active) {
          setError(e.message);
          setStatus("error");
        }
      });
    return () => {
      active = false;
    };
  }, [apiKey]);

  return { status, error, hasApiKey: Boolean(apiKey) };
}
