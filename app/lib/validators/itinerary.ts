export interface SaveItineraryPayload {
  uid: string;
  loopId: string;
  provinceId: string;
  selectedDays: number;
  dateFrom: string;
  dateTo: string;
  transportMode: "RENT" | "HIRE";
  selectedTransportPartnerId?: string;
  selectedAccommodationIds: string[];
  savedToCalendar?: boolean;
}

export function validateSaveItineraryPayload(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return { ok: false as const, message: "Payload must be an object." };
  }

  const candidate = payload as Partial<SaveItineraryPayload>;
  const hasRequiredStrings = [candidate.uid, candidate.loopId, candidate.provinceId, candidate.dateFrom, candidate.dateTo].every((value) => typeof value === "string" && value.length > 0);
  const hasValidDays = typeof candidate.selectedDays === "number" && candidate.selectedDays >= 1;
  const hasValidMode = candidate.transportMode === "RENT" || candidate.transportMode === "HIRE";
  const hasAccommodationList = Array.isArray(candidate.selectedAccommodationIds);

  if (!hasRequiredStrings || !hasValidDays || !hasValidMode || !hasAccommodationList) {
    return { ok: false as const, message: "Missing or invalid itinerary fields." };
  }

  return { ok: true as const, payload: candidate as SaveItineraryPayload };
}
