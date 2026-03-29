import { LoopRouteStop } from "@/lib/types";
import { shapeMapMarkers } from "@/lib/utils/mapMarkers";
import LeafletMapClient from "@/MapView/LeafletMap_client";

export function MapViewMain(props: { stops: LoopRouteStop[] }) {
  const markers = shapeMapMarkers(props.stops);

  if (!markers.length) {
    return (
      <div className="surface-card stack">
        <span className="eyebrow">Map View</span>
        <p className="muted" style={{ margin: 0 }}>No route markers are available for this loop yet.</p>
      </div>
    );
  }

  return (
    <div className="surface-card stack map-surface-card" style={{ gap: "1rem" }}>
      <div className="map-embed-shell">
        <LeafletMapClient markers={markers} />
      </div>
      <div className="stack" style={{ gap: "0.75rem" }}>
        {markers.map((marker, index) => (
          <a
            key={marker.id}
            href={`https://www.openstreetmap.org/?mlat=${marker.latitude}&mlon=${marker.longitude}#map=15/${marker.latitude}/${marker.longitude}`}
            target="_blank"
            rel="noreferrer"
            className="map-stop-link"
          >
            <span className="map-stop-index">{index + 1}</span>
            <span className="map-stop-copy">
              <strong>{marker.title}</strong>
              <span className="muted">{marker.latitude}, {marker.longitude}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default MapViewMain;
