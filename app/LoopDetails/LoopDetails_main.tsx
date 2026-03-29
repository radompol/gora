import { AppCard } from "@/components/ui";
import { LoopRoute, LoopRouteStop } from "@/lib/types";
import { shapeMapMarkers } from "@/lib/utils/mapMarkers";

export function LoopDetailsMain(props: { loop: LoopRoute; stops: LoopRouteStop[] }) {
  const markers = shapeMapMarkers(props.stops);

  return (
    <section className="section">
      <div className="container detail-hero">
        <div className="surface-card stack">
          <span className="eyebrow">Tourism Loop</span>
          <h1 style={{ margin: 0 }}>{props.loop.title}</h1>
          <p className="muted" style={{ margin: 0 }}>{props.loop.summary}</p>
          <div className="meta-list">
            <span>{props.loop.stopCount} stops</span>
            <span>{props.loop.minDays}-{props.loop.maxDays} days</span>
            <span>{props.loop.routeComplexity} effort</span>
          </div>
          <div className="tag-list">
            {props.loop.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
          </div>
          <a className="btn btn-primary" href={`/plan?loop=${props.loop.slug}`}>Plan itinerary</a>
        </div>
        <AppCard title="Route stop preview" summary="Classic map presentation placeholder with marker-driven stop snippets." tags={["Google Maps JS", `${markers.length} markers`]}>
          <ol style={{ margin: 0, paddingLeft: "1.2rem" }}>
            {props.stops.map((stop) => (
              <li key={`${stop.loopId}-${stop.orderIndex}`} style={{ marginBottom: "0.6rem" }}>
                <strong>{stop.stopTitle}</strong> <span className="muted">({stop.estimatedStayMinutes} mins)</span>
              </li>
            ))}
          </ol>
        </AppCard>
      </div>
    </section>
  );
}

export default LoopDetailsMain;
