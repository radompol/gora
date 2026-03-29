import { VerificationStatus } from "@/lib/types";

const statuses: VerificationStatus[] = ["unverified", "pending", "approved", "rejected"];

export function VerificationMain() {
  return (
    <section className="section">
      <div className="container">
        <div className="surface-card stack">
          <span className="eyebrow">Verification</span>
          <h1 style={{ margin: 0 }}>Identity verification workflow</h1>
          <p className="muted" style={{ margin: 0 }}>Scaffold for ID upload, moderation status, and admin approval linkage.</p>
          <div className="chip-row">
            {statuses.map((status) => <span key={status} className="chip">{status}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VerificationMain;
