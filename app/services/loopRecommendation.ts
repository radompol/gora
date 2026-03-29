import { DiscoveryMode, LoopRoute } from "@/lib/types";

export function recommendLoops(input: { loops: LoopRoute[]; provinceId?: string; mode: DiscoveryMode; selectedDays?: number }) {
  return input.loops
    .filter((loop) => !input.provinceId || loop.provinceId === input.provinceId)
    .filter((loop) => !input.selectedDays || (input.selectedDays >= loop.minDays && input.selectedDays <= loop.maxDays))
    .sort((a, b) => {
      const aScore = input.mode === "MORE_FOOD" ? a.foodWeight : input.mode === "MORE_LOCATIONS" ? a.locationWeight : a.foodWeight + a.locationWeight;
      const bScore = input.mode === "MORE_FOOD" ? b.foodWeight : input.mode === "MORE_LOCATIONS" ? b.locationWeight : b.foodWeight + b.locationWeight;
      return bScore - aScore;
    });
}
