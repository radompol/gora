import { DiscoveryCard, DiscoveryMode } from "@/lib/types";

const modeWeights: Record<DiscoveryMode, { food: number; location: number; ads: number }> = {
  FOOD_AND_LOCATIONS: { food: 1, location: 1, ads: 0.4 },
  EXPLORE_ALL: { food: 0.9, location: 0.9, ads: 0.5 },
  MORE_FOOD: { food: 1.2, location: 0.65, ads: 0.45 },
  MORE_LOCATIONS: { food: 0.65, location: 1.2, ads: 0.45 },
  BALANCED: { food: 1, location: 1, ads: 0.35 }
};

export function rankDiscoveryCards(cards: DiscoveryCard[], mode: DiscoveryMode, preferredProvinceId?: string) {
  const weights = modeWeights[mode];
  return cards.map((card) => {
    const provinceBonus = preferredProvinceId && card.provinceId === preferredProvinceId ? 0.25 : 0;
    const typeWeight = card.type === "food" ? weights.food : card.type === "ad" ? weights.ads : weights.location;
    return { ...card, score: Number((card.score + provinceBonus + typeWeight).toFixed(2)) };
  }).sort((a, b) => b.score - a.score);
}
