import { LoopRoute, LoopRouteStop, SavedItinerary, TransportPartner } from "@/lib/types";
import { buildDateRange } from "@/lib/utils/dateRange";
import { buildItineraryChecklist } from "@/lib/utils/itineraryChecklist";
import { buildRouteSummary } from "@/lib/utils/routeSummary";

export function createItineraryDraft(input: {
  itineraryId: string;
  uid: string;
  loop: LoopRoute;
  stops: LoopRouteStop[];
  selectedDays: number;
  dateFrom: string;
  transportMode: "RENT" | "HIRE";
  transportPartner?: TransportPartner;
  selectedAccommodationIds?: string[];
}): SavedItinerary {
  const dates = buildDateRange(input.dateFrom, input.selectedDays);
  const checklist = buildItineraryChecklist({
    loop: input.loop,
    selectedDays: input.selectedDays,
    transportPartner: input.transportPartner,
    accommodationCount: input.selectedAccommodationIds?.length ?? 0
  });

  return {
    id: input.itineraryId,
    uid: input.uid,
    loopId: input.loop.id,
    provinceId: input.loop.provinceId,
    selectedDays: input.selectedDays,
    dateFrom: dates.dateFrom,
    dateTo: dates.dateTo,
    transportMode: input.transportMode,
    selectedTransportPartnerId: input.transportPartner?.id,
    selectedAccommodationIds: input.selectedAccommodationIds ?? [],
    itinerarySnapshot: {
      loopTitle: input.loop.title,
      routeSummary: buildRouteSummary(input.loop, input.stops),
      stops: input.stops
    },
    checklistSnapshot: checklist,
    savedToCalendar: false,
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}
