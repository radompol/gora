"use client";

import { useState } from "react";

export function SearchMain() {
  const [query, setQuery] = useState("");

  return (
    <div className="surface-card form-grid">
      <span className="eyebrow">Search</span>
      <div className="field">
        <label htmlFor="search">Search places, loops, foods, and provinces</label>
        <input id="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by route, food, or area" />
      </div>
      <p className="muted" style={{ margin: 0 }}>Wire this to `search_indexes` backed by Firestore or a dedicated search service.</p>
    </div>
  );
}

export default SearchMain;
