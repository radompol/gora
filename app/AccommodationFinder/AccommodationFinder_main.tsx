import { AccommodationItem } from "@/lib/types";

export function AccommodationFinderMain(props: { items: AccommodationItem[]; visible: boolean }) {
  if (!props.visible) {
    return null;
  }

  return (
    <div className="surface-card stack">
      <span className="eyebrow">Accommodation Finder</span>
      <p className="muted" style={{ margin: 0 }}>Grouped cached results from provider adapters. This UI avoids implying direct booking unless provider integration is active.</p>
      <div className="grid grid-3">
        {props.items.map((item) => (
          <article key={item.id} className="surface-card stack">
            <h3 style={{ margin: 0 }}>{item.name}</h3>
            <p className="muted" style={{ margin: 0 }}>{item.formattedAddress}</p>
            <span className="tag">{item.category}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

export default AccommodationFinderMain;
