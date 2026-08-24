import { useCallback, useState } from "react";
import { toast } from "sonner";

import type { LatLng } from "@/types/river";

export type UserLocation = { position: LatLng; accuracy: number };

export function useUserLocation() {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const locate = useCallback(async (): Promise<UserLocation | null> => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser.");
      return null;
    }
    setIsLocating(true);
    try {
      const pos = await new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
        }),
      );
      const next: UserLocation = {
        position: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        accuracy: pos.coords.accuracy,
      };
      setLocation(next);
      return next;
    } catch (e) {
      const err = e as GeolocationPositionError;
      toast.error(
        err?.code === 1
          ? "Location permission was denied."
          : "Unable to determine your location.",
      );
      return null;
    } finally {
      setIsLocating(false);
    }
  }, []);

  const clear = useCallback(() => setLocation(null), []);

  return { location, isLocating, locate, clear };
}
