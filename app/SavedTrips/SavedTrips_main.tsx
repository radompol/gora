import { SavedItinerary } from "@/lib/types";

export function SavedTripsMain(props: { items: SavedItinerary[] }) {
  return (
    <section className="section">
      <div className="container stack">
        {props.items.map((item) => (
          <article key={item.id} className="surface-card stack">
            <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0 }}>{String(item.itinerarySnapshot.loopTitle)}</h2>
                <p className="muted" style={{ margin: 0 }}>{item.dateFrom} to {item.dateTo}</p>
              </div>
              <span className="status-pill">{item.savedToCalendar ? "Calendar synced" : "Calendar pending"}</span>
            </div>
            <div className="button-row">
              <button className="btn btn-secondary">Re-open</button>
              <button className="btn btn-secondary">Archive</button>
              <button className="btn btn-secondary">Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SavedTripsMain;
