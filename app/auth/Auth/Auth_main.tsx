export function AuthMain() {
  return (
    <section className="section">
      <div className="container">
        <div className="surface-card form-grid">
          <span className="eyebrow">Firebase Auth</span>
          <h1 style={{ margin: 0 }}>Log in or create an account.</h1>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="traveler@example.com" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Minimum 8 characters" />
          </div>
          <div className="button-row">
            <button className="btn btn-primary">Continue with email</button>
            <button className="btn btn-secondary">Open signup flow</button>
          </div>
          <p className="muted" style={{ margin: 0 }}>Consent acceptance should be checked before auth completion and persisted to <code>user_consents/{"{uid}"}</code> after sign-in.</p>
        </div>
      </div>
    </section>
  );
}

export default AuthMain;
