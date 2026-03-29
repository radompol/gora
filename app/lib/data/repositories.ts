import { accommodationCache, adsMsmes, clusterSpots, foodSpots, loopRoutes, loopRouteStops, provinces, searchIndexes, spots, transportPartners } from "@/lib/data/demoContent";

export async function getProvinceBySlug(slug: string) { return provinces.find((province) => province.slug === slug); }
export async function getProvinceById(id: string) { return provinces.find((province) => province.id === id); }
export async function getSpotBySlug(slug: string) { return spots.find((spot) => spot.slug === slug); }
export async function getClusterBySlug(slug: string) { return clusterSpots.find((spot) => spot.slug === slug); }
export async function getFoodBySlug(slug: string) { return foodSpots.find((spot) => spot.slug === slug); }
export async function getLoopBySlug(slug: string) { return loopRoutes.find((loop) => loop.slug === slug && loop.isPublished); }
export async function getLoopStops(loopId: string) { return loopRouteStops.filter((stop) => stop.loopId === loopId).sort((a, b) => a.orderIndex - b.orderIndex); }
export async function listPublishedLoops() { return loopRoutes.filter((loop) => loop.isPublished); }
export async function listProvinces() { return provinces; }
export async function listDiscoveryContent() { return { spots, clusterSpots, foodSpots, loopRoutes, adsMsmes }; }
export async function listAdsByProvince(provinceId: string) { return adsMsmes.filter((ad) => ad.provinceId === provinceId); }
export async function listTransportPartnersByProvince(provinceId: string) { return transportPartners.filter((item) => item.provinceId === provinceId && item.isPublished); }
export async function listAccommodationByProvince(provinceId: string) { return accommodationCache.filter((item) => item.provinceId === provinceId && item.isVisible); }
export async function searchPublicIndex(query: string) {
  const needle = query.toLowerCase();
  return searchIndexes.filter((item) => item.title.toLowerCase().includes(needle) || item.keywords.some((keyword) => keyword.includes(needle)));
}
