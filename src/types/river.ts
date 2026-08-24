export type LatLng = { lat: number; lng: number };

export type SelectedRiver = {
  id: string;
  name: string;
  formattedAddress?: string;
  location: LatLng;
  /** Suggested map zoom for this place. */
  zoom: number;
};

export type RiverSearchResult = {
  id: string;
  name: string;
  formattedAddress?: string;
  location: LatLng;
  viewportSpanKm?: number;
};
