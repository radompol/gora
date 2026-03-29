import { LoopRoute, LoopRouteStop } from "@/lib/types";

export function buildRouteSummary(loop: LoopRoute, stops: LoopRouteStop[]): string {
  const names = stops.map((stop) => stop.stopTitle).join(", ");
  return `${loop.title}: ${stops.length} stops across ${loop.minDays}-${loop.maxDays} days. Stops include ${names}.`;
}
