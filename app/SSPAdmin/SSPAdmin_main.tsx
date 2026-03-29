import { firestoreSchemaGuide } from "@/lib/firestore/schema";

export function SSPAdminMain() {
  return (
    <section className="section">
      <div className="container stack">
        <div className="surface-card stack">
          <span className="eyebrow">SSP Admin</span>
          <h1 style={{ margin: 0 }}>Service support panel for operations and moderation.</h1>
          <p className="muted" style={{ margin: 0 }}>Use this module to review accommodations, transport partner visibility, tourism loop status, verification requests, and content quality flags.</p>
        </div>
        <div className="grid grid-2">
          <article className="surface-card stack">
            <h2 style={{ margin: 0 }}>Operational queues</h2>
            <div className="tag-list">
              <span className="tag">Verification approvals</span>
              <span className="tag">Accommodation visibility</span>
              <span className="tag">Transport sync review</span>
              <span className="tag">Ad moderation</span>
            </div>
          </article>
          <article className="surface-card stack">
            <h2 style={{ margin: 0 }}>Firestore guide</h2>
            <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{JSON.stringify(firestoreSchemaGuide, null, 2)}</pre>
          </article>
        </div>
      </div>
    </section>
  );
}

export default SSPAdminMain;
