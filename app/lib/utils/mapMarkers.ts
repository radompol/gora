import { LoopRouteStop } from "@/lib/types";

export function shapeMapMarkers(stops: LoopRouteStop[]) {
  return stops.map((stop) => ({
    id: `${stop.loopId}-${stop.orderIndex}`,
    title: stop.stopTitle,
    latitude: stop.latitude,
    longitude: stop.longitude,
    snippet: stop.notes
  }));
}
