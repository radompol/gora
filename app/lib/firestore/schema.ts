export const COLLECTIONS = {
  users: "users",
  userVerifications: "user_verifications",
  userConsents: "user_consents",
  userPreferences: "user_preferences",
  savedItineraries: "saved_itineraries",
  provinces: "provinces",
  spots: "spots",
  clusterSpots: "cluster_spots",
  foodSpots: "food_spots",
  loopRoutes: "loop_routes",
  loopRouteStops: "loop_route_stops",
  adsMsmes: "ads_msmes",
  transportPartners: "transport_partners",
  accommodationCache: "accommodation_cache",
  searchIndexes: "search_indexes"
} as const;

export const firestoreSchemaGuide = {
  users: ["uid", "fullName", "email", "mobileNumber", "authProvider", "isVerified", "profileImage", "currentProvinceId", "createdAt", "updatedAt"],
  user_consents: ["uid", "termsAccepted", "termsAcceptedAt", "privacyAccepted", "privacyAcceptedAt", "versionTag"],
  user_preferences: ["uid", "defaultDiscoveryMode", "provincePreferenceMap", "favoriteProvinces", "lastKnownProvinceId", "foodBiasScore", "locationBiasScore", "updatedAt"],
  loop_routes: ["title", "slug", "provinceId", "loopType", "summary", "heroImage", "stopCount", "minDays", "maxDays", "routeComplexity", "foodWeight", "locationWeight", "tags", "recommendedStartArea", "recommendedEndArea", "isPublished", "createdAt", "updatedAt"],
  loop_route_stops: ["loopId", "orderIndex", "stopRefType", "stopRefId", "stopTitle", "latitude", "longitude", "estimatedStayMinutes", "stopCategory", "notes"],
  saved_itineraries: ["uid", "loopId", "provinceId", "selectedDays", "dateFrom", "dateTo", "transportMode", "selectedTransportPartnerId", "selectedAccommodationIds", "itinerarySnapshot", "checklistSnapshot", "savedToCalendar", "status", "createdAt", "updatedAt"],
  transport_partners: ["sourceTag", "name", "type", "provinceId", "municipalities", "contactNumber", "facebookUrl", "instagramUrl", "serviceDescription", "availabilityNotes", "isPublished", "lastSyncedAt"],
  accommodation_cache: ["name", "sourceApi", "sourceItemId", "placeId", "provinceId", "municipality", "latitude", "longitude", "formattedAddress", "rating", "imageUrl", "contactInfo", "bookingUrl", "category", "fetchedAt", "rawPayload", "isVisible"]
} as const;
