"use client";

import { useState } from "react";

export function ConsentGateMain() {
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  return (
    <section className="section">
      <div className="container">
        <div className="surface-card stack">
          <span className="eyebrow">Consent Gate</span>
          <h1 style={{ margin: 0 }}>Review privacy policy and terms before continuing.</h1>
          <label><input type="checkbox" checked={privacyAccepted} onChange={() => setPrivacyAccepted((value) => !value)} /> I accept the privacy policy.</label>
          <label><input type="checkbox" checked={termsAccepted} onChange={() => setTermsAccepted((value) => !value)} /> I accept the terms of service.</label>
          <button className="btn btn-primary" disabled={!(privacyAccepted && termsAccepted)}>Continue to authentication</button>
        </div>
      </div>
    </section>
  );
}

export default ConsentGateMain;
