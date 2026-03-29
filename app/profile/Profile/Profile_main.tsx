import { StatusLine } from "@/components/ui";

export function ProfileMain() {
  return (
    <section className="section">
      <div className="container">
        <div className="surface-card stack">
          <span className="eyebrow">Profile</span>
          <h1 style={{ margin: 0 }}>Traveler profile</h1>
          <StatusLine label="Verification required for protected actions" />
          <p className="muted" style={{ margin: 0 }}>Store province preferences, saved trips, account settings, and verification status here.</p>
        </div>
      </div>
    </section>
  );
}

export default ProfileMain;
