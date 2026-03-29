import SavedTripsMain from "@/SavedTrips/SavedTrips_main";
import { loopRouteStops, loopRoutes, transportPartners } from "@/lib/data/demoContent";
import { createItineraryDraft } from "@/services/itineraryBuilder";

export default function SavedPage() {
  const sample = createItineraryDraft({
    itineraryId: "saved-1",
    uid: "demo-user",
    loop: loopRoutes[0],
    stops: loopRouteStops.filter((stop) => stop.loopId === loopRoutes[0].id),
    selectedDays: 2,
    dateFrom: "2026-04-08",
    transportMode: "HIRE",
    transportPartner: transportPartners[0],
    selectedAccommodationIds: []
  });

  return <SavedTripsMain items={[{ ...sample, status: "saved", savedToCalendar: true }]} />;
}
