export interface Coordinates {
  latitude: number;
  longitude: number;
}

export function parseGeolocationPosition(position: GeolocationPosition): Coordinates {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude
  };
}
