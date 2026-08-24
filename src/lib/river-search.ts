import { haversineKm } from "@/lib/map-utils";
import type { RiverSearchResult } from "@/types/river";

/**
 * Places API (New) text search via the Maps JS API `Place.searchByText`.
 * Not restricted to rivers — any place/water body query works.
 */
export async function searchPlaces(
  query: string,
  bias?: { center: google.maps.LatLngLiteral; radiusKm: number },
): Promise<RiverSearchResult[]> {
  const { Place } = (await google.maps.importLibrary("places")) as google.maps.PlacesLibrary;

  const request: google.maps.places.SearchByTextRequest = {
    textQuery: query,
    fields: ["id", "displayName", "formattedAddress", "location", "viewport"],
    maxResultCount: 8,
  };
  if (bias) {
    request.locationBias = new google.maps.Circle({
      center: bias.center,
      radius: Math.min(bias.radiusKm, 50) * 1000,
    });
  }

  const { places } = await Place.searchByText(request);

  return places
    .map((place): RiverSearchResult | null => {
      const loc = place.location;
      if (!loc) return null;
      const viewport = place.viewport;
      const spanKm = viewport
        ? haversineKm(
            { lat: viewport.getSouthWest().lat(), lng: viewport.getSouthWest().lng() },
            { lat: viewport.getNorthEast().lat(), lng: viewport.getNorthEast().lng() },
          )
        : undefined;
      return {
        id: place.id ?? `${loc.lat()},${loc.lng()}`,
        name: place.displayName ?? query,
        ...(place.formattedAddress ? { formattedAddress: place.formattedAddress } : {}),
        location: { lat: loc.lat(), lng: loc.lng() },
        ...(spanKm !== undefined ? { viewportSpanKm: spanKm } : {}),
      };
    })
    .filter((r): r is RiverSearchResult => r !== null);
}
