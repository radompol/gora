import AccommodationFinderMain from "@/AccommodationFinder/AccommodationFinder_main";
import CalendarConnectMain from "@/CalendarConnect/CalendarConnect_main";
import ItineraryPlannerMain from "@/ItineraryPlanner/ItineraryPlanner_main";
import ItinerarySummaryMain from "@/ItinerarySummary/ItinerarySummary_main";
import TransportOptionsMain from "@/TransportOptions/TransportOptions_main";
import { accommodationCache, loopRouteStops, loopRoutes, transportPartners } from "@/lib/data/demoContent";
import { createItineraryDraft } from "@/services/itineraryBuilder";
import { rankTransportPartners } from "@/services/transportRanking";

export default function PlanPage() {
  const loop = loopRoutes[0];
  const itinerary = createItineraryDraft({
    itineraryId: "draft-itinerary-1",
    uid: "guest",
    loop,
    stops: loopRouteStops.filter((item) => item.loopId === loop.id),
    selectedDays: 2,
    dateFrom: "2026-04-01",
    transportMode: "RENT",
    transportPartner: transportPartners[0],
    selectedAccommodationIds: accommodationCache.map((item) => item.id)
  });

  return (
    <section className="section">
      <div className="container stack">
        <div className="grid grid-2">
          <ItineraryPlannerMain loop={loop} />
          <TransportOptionsMain items={rankTransportPartners(transportPartners.filter((item) => item.provinceId === loop.provinceId), "RENT")} mode="RENT" />
        </div>
        <AccommodationFinderMain items={accommodationCache.filter((item) => item.provinceId === loop.provinceId)} visible={true} />
        <div className="grid grid-2">
          <ItinerarySummaryMain itinerary={itinerary} />
          <CalendarConnectMain itinerary={itinerary} />
        </div>
      </div>
    </section>
  );
}
