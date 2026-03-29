import { SavedItinerary } from "@/lib/types";

export function CalendarConnectMain(props: { itinerary: SavedItinerary }) {
  const notes = [String(props.itinerary.itinerarySnapshot.routeSummary), ...props.itinerary.checklistSnapshot].join("\n");

  return (
    <div className="surface-card stack">
      <span className="eyebrow">Calendar Connect</span>
      <p className="muted" style={{ margin: 0 }}>Prepared Google Calendar event payload.</p>
      <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>
        {JSON.stringify({
          summary: String(props.itinerary.itinerarySnapshot.loopTitle),
          start: { date: props.itinerary.dateFrom },
          end: { date: props.itinerary.dateTo },
          description: notes
        }, null, 2)}
      </pre>
    </div>
  );
}

export default CalendarConnectMain;
