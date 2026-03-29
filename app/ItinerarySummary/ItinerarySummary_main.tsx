import { SavedItinerary } from "@/lib/types";

export function ItinerarySummaryMain(props: { itinerary: SavedItinerary }) {
  return (
    <div className="surface-card stack">
      <span className="eyebrow">Itinerary Summary</span>
      <h2 style={{ margin: 0 }}>{String(props.itinerary.itinerarySnapshot.loopTitle)}</h2>
      <p className="muted" style={{ margin: 0 }}>{props.itinerary.dateFrom} to {props.itinerary.dateTo}</p>
      <div className="tag-list">
        <span className="tag">{props.itinerary.transportMode}</span>
        <span className="tag">{props.itinerary.selectedDays} days</span>
      </div>
      <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
        {props.itinerary.checklistSnapshot.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="button-row">
        <button className="btn btn-primary">Save itinerary</button>
        <button className="btn btn-secondary">Add to Google Calendar</button>
      </div>
    </div>
  );
}

export default ItinerarySummaryMain;
