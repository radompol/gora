import { TransportPartner } from "@/lib/types";

export function TransportOptionsMain(props: { items: TransportPartner[]; mode: "RENT" | "HIRE" }) {
  return (
    <div className="surface-card stack">
      <span className="eyebrow">Powered by TrakZ</span>
      <h2 style={{ margin: 0 }}>Transport options</h2>
      <p className="muted" style={{ margin: 0 }}>Mode selected: {props.mode === "RENT" ? "Rent" : "Hire / Community Transport"}</p>
      <div className="grid grid-2">
        {props.items.map((item) => (
          <article key={item.id} className="surface-card stack">
            <h3 style={{ margin: 0 }}>{item.name}</h3>
            <p className="muted" style={{ margin: 0 }}>{item.serviceDescription}</p>
            <p className="muted" style={{ margin: 0 }}>{item.contactNumber}</p>
            <div className="tag-list">
              <span className="tag">{item.type}</span>
              {item.municipalities.map((municipality) => <span key={municipality} className="tag">{municipality}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default TransportOptionsMain;
