import { AccommodationItem, AdMsme, ClusterSpot, FoodSpot, LoopRoute, LoopRouteStop, Province, SearchIndexEntry, Spot, TransportPartner } from "@/lib/types";

const image = (seed: string) => `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=1200&q=80`;

export const provinces: Province[] = [
  { id: "cebu", slug: "cebu", name: "Cebu", heroImage: image("photo-1500530855697-b586d89ba3ee"), summary: "Coastal food loops, mountain viewpoints, and artisan town clusters.", loopsHighlight: ["heritage-flavors-loop", "north-coast-slow-route"] },
  { id: "bohol", slug: "bohol", name: "Bohol", heroImage: image("photo-1506744038136-46273834b3fb"), summary: "Countryside circuits, cacao stops, and river-based tourism pockets.", loopsHighlight: ["river-cacao-escape"] }
];

export const spots: Spot[] = [
  { id: "sirao-ridge", kind: "spot", slug: "sirao-ridge", provinceId: "cebu", title: "Sirao Ridge View Deck", summary: "Highland sunrise stop with native breakfast stalls and easy access from the city edge.", heroImage: image("photo-1501785888041-af3ef285b470"), municipality: "Cebu City", latitude: 10.368, longitude: 123.825, tags: ["sunrise", "viewpoint", "easy-stop"] }
];

export const clusterSpots: ClusterSpot[] = [
  { id: "carcar-craft-cluster", kind: "cluster", slug: "carcar-craft-cluster", provinceId: "cebu", title: "Carcar Craft and Snack Cluster", summary: "A walkable cluster of handmade goods, local snacks, and heritage facades.", heroImage: image("photo-1517457373958-b7bdd4587205"), municipality: "Carcar", latitude: 10.106, longitude: 123.64, tags: ["cluster", "craft", "heritage"] }
];

export const foodSpots: FoodSpot[] = [
  { id: "boljoon-table", kind: "food", slug: "boljoon-table", provinceId: "cebu", title: "Boljoon Seaside Table", summary: "Known for grilled seafood, coconut desserts, and easy bus stop access.", heroImage: image("photo-1414235077428-338989a2e8c0"), municipality: "Boljoon", latitude: 9.628, longitude: 123.484, tags: ["seafood", "local-food", "coastal"] }
];

export const loopRoutes: LoopRoute[] = [
  { id: "heritage-flavors-loop", title: "Heritage Flavors Loop", slug: "heritage-flavors-loop", provinceId: "cebu", loopType: "FOOD_AND_LOCATION_ROUTE", summary: "A balanced day-to-two-day route linking food stories, slow heritage streets, and scenic viewpoints.", heroImage: image("photo-1490645935967-10de6ba17061"), stopCount: 5, minDays: 1, maxDays: 2, routeComplexity: "moderate", foodWeight: 0.7, locationWeight: 0.7, tags: ["family", "weekend", "heritage", "food"], recommendedStartArea: "Cebu City", recommendedEndArea: "Carcar", isPublished: true, createdAt: "2026-03-01T00:00:00.000Z", updatedAt: "2026-03-01T00:00:00.000Z" },
  { id: "river-cacao-escape", title: "River and Cacao Escape", slug: "river-cacao-escape", provinceId: "bohol", loopType: "MORE_FOOD_LESS_LOCATIONS", summary: "Soft-paced countryside route focused on cacao tastings, river views, and low-effort transfers.", heroImage: image("photo-1469474968028-56623f02e42e"), stopCount: 4, minDays: 1, maxDays: 3, routeComplexity: "easy", foodWeight: 0.85, locationWeight: 0.55, tags: ["cacao", "slow-travel", "couples"], recommendedStartArea: "Tagbilaran", recommendedEndArea: "Loboc", isPublished: true, createdAt: "2026-03-01T00:00:00.000Z", updatedAt: "2026-03-01T00:00:00.000Z" }
];

export const loopRouteStops: LoopRouteStop[] = [
  { loopId: "heritage-flavors-loop", orderIndex: 1, stopRefType: "spot", stopRefId: "sirao-ridge", stopTitle: "Sirao Ridge View Deck", latitude: 10.368, longitude: 123.825, estimatedStayMinutes: 90, stopCategory: "location", notes: "Best visited before 8 AM." },
  { loopId: "heritage-flavors-loop", orderIndex: 2, stopRefType: "cluster", stopRefId: "carcar-craft-cluster", stopTitle: "Carcar Craft and Snack Cluster", latitude: 10.106, longitude: 123.64, estimatedStayMinutes: 120, stopCategory: "cluster", notes: "Works well for lunch and shopping." },
  { loopId: "heritage-flavors-loop", orderIndex: 3, stopRefType: "food", stopRefId: "boljoon-table", stopTitle: "Boljoon Seaside Table", latitude: 9.628, longitude: 123.484, estimatedStayMinutes: 75, stopCategory: "food", notes: "Reserve ahead for large groups." }
];

export const adsMsmes: AdMsme[] = [
  { id: "ad-1", provinceId: "cebu", title: "Handmade Weaves from Carcar", description: "Sponsored MSME showcase with route-friendly pickup options.", imageUrl: image("photo-1521572163474-6864f9cf17ab"), ctaLabel: "View local products", targetHref: "/clusters/carcar-craft-cluster", isSponsored: true }
];

export const transportPartners: TransportPartner[] = [
  { id: "trakz-cebu-rental", sourceTag: "TRAKZ", name: "TrakZ Cebu Community Rentals", type: "rental", provinceId: "cebu", municipalities: ["Cebu City", "Carcar", "Boljoon"], contactNumber: "+63 912 345 6789", facebookUrl: "https://facebook.com/trakz-cebu", instagramUrl: "https://instagram.com/trakzcebu", serviceDescription: "Tourism loop-ready van and SUV rentals with provincial dispatch support.", availabilityNotes: "Peak holiday dates require 48-hour lead time.", isPublished: true, lastSyncedAt: "2026-03-01T00:00:00.000Z" },
  { id: "trakz-bohol-hire", sourceTag: "TRAKZ", name: "TrakZ Bohol Route Cooperative", type: "coop", provinceId: "bohol", municipalities: ["Tagbilaran", "Loboc", "Bilar"], contactNumber: "+63 917 111 2222", facebookUrl: "https://facebook.com/trakz-bohol", serviceDescription: "Community transport for loop-based countryside trips and group transfers.", availabilityNotes: "Shared dispatch windows every 90 minutes.", isPublished: true, lastSyncedAt: "2026-03-01T00:00:00.000Z" }
];

export const accommodationCache: AccommodationItem[] = [
  { id: "cebu-inn-1", name: "South Route Garden Inn", sourceApi: "google_places", sourceItemId: "place_001", placeId: "place_001", provinceId: "cebu", municipality: "Carcar", latitude: 10.114, longitude: 123.645, formattedAddress: "Carcar, Cebu", rating: 4.4, imageUrl: image("photo-1566073771259-6a8506099945"), contactInfo: "+63 900 123 1234", bookingUrl: "", category: "inn", fetchedAt: "2026-03-01T00:00:00.000Z", rawPayload: {}, isVisible: true }
];

export const searchIndexes: SearchIndexEntry[] = [
  { id: "idx-1", type: "province", title: "Cebu", slug: "cebu", keywords: ["cebu", "province"] },
  { id: "idx-2", type: "loop", title: "Heritage Flavors Loop", slug: "heritage-flavors-loop", provinceId: "cebu", keywords: ["heritage", "food", "loop"] }
];
