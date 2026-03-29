export type DiscoveryMode =
  | "FOOD_AND_LOCATIONS"
  | "EXPLORE_ALL"
  | "MORE_FOOD"
  | "MORE_LOCATIONS"
  | "BALANCED";

export type VerificationStatus = "unverified" | "pending" | "approved" | "rejected";
export type LoopType = "FOOD_ROUTE" | "FOOD_AND_LOCATION_ROUTE" | "PURE_LOCATION_ROUTE" | "MORE_LOCATIONS_LESS_FOOD" | "MORE_FOOD_LESS_LOCATIONS";
export type StopRefType = "spot" | "cluster" | "food";
export type StopCategory = "location" | "food" | "cluster";

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  mobileNumber?: string;
  authProvider: "password" | "google" | "facebook";
  isVerified: boolean;
  profileImage?: string;
  currentProvinceId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserVerification {
  uid: string;
  status: VerificationStatus;
  submittedAt?: string;
  reviewedAt?: string;
  rejectionReason?: string;
  idImageUrl?: string;
}

export interface UserConsent {
  uid: string;
  termsAccepted: boolean;
  termsAcceptedAt?: string;
  privacyAccepted: boolean;
  privacyAcceptedAt?: string;
  versionTag: string;
}

export interface UserPreference {
  uid: string;
  defaultDiscoveryMode: DiscoveryMode;
  provincePreferenceMap: Record<string, DiscoveryMode>;
  favoriteProvinces: string[];
  lastKnownProvinceId?: string;
  foodBiasScore: number;
  locationBiasScore: number;
  updatedAt: string;
}

export interface Province {
  id: string;
  slug: string;
  name: string;
  heroImage: string;
  summary: string;
  loopsHighlight: string[];
}

export interface SpotBase {
  id: string;
  slug: string;
  provinceId: string;
  title: string;
  summary: string;
  heroImage: string;
  municipality: string;
  latitude: number;
  longitude: number;
  tags: string[];
}

export interface Spot extends SpotBase { kind: "spot"; }
export interface ClusterSpot extends SpotBase { kind: "cluster"; }
export interface FoodSpot extends SpotBase { kind: "food"; }

export interface LoopRoute {
  id: string;
  title: string;
  slug: string;
  provinceId: string;
  loopType: LoopType;
  summary: string;
  heroImage: string;
  stopCount: number;
  minDays: number;
  maxDays: number;
  routeComplexity: "easy" | "moderate" | "high";
  foodWeight: number;
  locationWeight: number;
  tags: string[];
  recommendedStartArea: string;
  recommendedEndArea: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LoopRouteStop {
  loopId: string;
  orderIndex: number;
  stopRefType: StopRefType;
  stopRefId: string;
  stopTitle: string;
  latitude: number;
  longitude: number;
  estimatedStayMinutes: number;
  stopCategory: StopCategory;
  notes: string;
}

export interface AdMsme {
  id: string;
  provinceId: string;
  title: string;
  description: string;
  imageUrl: string;
  ctaLabel: string;
  targetHref: string;
  isSponsored: boolean;
}

export interface TransportPartner {
  id: string;
  sourceTag: "TRAKZ";
  name: string;
  type: "rental" | "coop" | "association";
  provinceId: string;
  municipalities: string[];
  contactNumber: string;
  facebookUrl?: string;
  instagramUrl?: string;
  serviceDescription: string;
  availabilityNotes: string;
  isPublished: boolean;
  lastSyncedAt: string;
}

export interface AccommodationItem {
  id: string;
  name: string;
  sourceApi: string;
  sourceItemId: string;
  placeId?: string;
  provinceId: string;
  municipality: string;
  latitude: number;
  longitude: number;
  formattedAddress: string;
  rating?: number;
  imageUrl?: string;
  contactInfo?: string;
  bookingUrl?: string;
  category: string;
  fetchedAt: string;
  rawPayload: Record<string, unknown>;
  isVisible: boolean;
}

export interface SavedItinerary {
  id: string;
  uid: string;
  loopId: string;
  provinceId: string;
  selectedDays: number;
  dateFrom: string;
  dateTo: string;
  transportMode: "RENT" | "HIRE";
  selectedTransportPartnerId?: string;
  selectedAccommodationIds: string[];
  itinerarySnapshot: Record<string, unknown>;
  checklistSnapshot: string[];
  savedToCalendar: boolean;
  status: "draft" | "saved" | "archived";
  createdAt: string;
  updatedAt: string;
}

export interface SearchIndexEntry {
  id: string;
  type: "province" | "spot" | "cluster" | "food" | "loop";
  title: string;
  slug: string;
  provinceId?: string;
  keywords: string[];
}

export interface DiscoveryCard {
  id: string;
  type: "spot" | "cluster" | "food" | "loop" | "ad";
  title: string;
  summary: string;
  imageUrl: string;
  href: string;
  provinceId: string;
  tags: string[];
  score: number;
}
