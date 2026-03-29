"use client";

import { useMemo, useState } from "react";

import { provinces } from "@/lib/data/demoContent";
import { DiscoveryMode } from "@/lib/types";

const modeOptions: DiscoveryMode[] = ["FOOD_AND_LOCATIONS", "EXPLORE_ALL", "MORE_FOOD", "MORE_LOCATIONS", "BALANCED"];
const philippineProvinceNames = [
  "Abra", "Agusan del Norte", "Agusan del Sur", "Aklan", "Albay", "Antique", "Apayao", "Aurora", "Basilan", "Bataan",
  "Batanes", "Batangas", "Benguet", "Biliran", "Bohol", "Bukidnon", "Bulacan", "Cagayan", "Camarines Norte", "Camarines Sur",
  "Camiguin", "Capiz", "Catanduanes", "Cavite", "Cebu", "Cotabato", "Davao de Oro", "Davao del Norte", "Davao del Sur",
  "Davao Occidental", "Davao Oriental", "Dinagat Islands", "Eastern Samar", "Guimaras", "Ifugao", "Ilocos Norte",
  "Ilocos Sur", "Iloilo", "Isabela", "Kalinga", "La Union", "Laguna", "Lanao del Norte", "Lanao del Sur", "Leyte",
  "Maguindanao del Norte", "Maguindanao del Sur", "Marinduque", "Masbate", "Misamis Occidental", "Misamis Oriental",
  "Mountain Province", "Negros Occidental", "Negros Oriental", "Northern Samar", "Nueva Ecija", "Nueva Vizcaya",
  "Occidental Mindoro", "Oriental Mindoro", "Palawan", "Pampanga", "Pangasinan", "Quezon", "Quirino", "Rizal",
  "Romblon", "Samar", "Sarangani", "Siquijor", "Sorsogon", "South Cotabato", "Southern Leyte", "Sultan Kudarat",
  "Sulu", "Surigao del Norte", "Surigao del Sur", "Tarlac", "Tawi-Tawi", "Zambales", "Zamboanga del Norte",
  "Zamboanga del Sur", "Zamboanga Sibugay"
];

export function ProvinceSelectorMain() {
  const [provinceId, setProvinceId] = useState(provinces[0]?.id ?? "");
  const [query, setQuery] = useState(provinces[0]?.name ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<DiscoveryMode>("FOOD_AND_LOCATIONS");

  const provinceOptions = useMemo(() => {
    const liveOptions = provinces.map((province) => ({
      id: province.id,
      name: province.name,
      hasContent: true
    }));

    const known = new Set(liveOptions.map((province) => province.name.toLowerCase()));
    const staticOptions = philippineProvinceNames
      .filter((name) => !known.has(name.toLowerCase()))
      .map((name) => ({
        id: name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-"),
        name,
        hasContent: false
      }));

    return [...liveOptions, ...staticOptions];
  }, []);

  const filteredProvinces = useMemo(() => {
    const needle = query.trim().toLowerCase();

    if (!needle) {
      return provinceOptions.slice(0, 12);
    }

    return provinceOptions.filter((province) => province.name.toLowerCase().includes(needle)).slice(0, 12);
  }, [provinceOptions, query]);

  const activeProvince = provinceOptions.find((province) => province.id === provinceId);
  const selectedProvinceLabel = activeProvince?.name || query || "None";

  function selectProvince(nextProvinceId: string) {
    const selected = provinceOptions.find((province) => province.id === nextProvinceId);
    setProvinceId(nextProvinceId);
    setQuery(selected?.name ?? "");
    setIsOpen(false);
  }

  return (
    <div className="surface-card form-grid">
      <span className="eyebrow">Province Preference</span>
      <div className="field">
        <label htmlFor="province-search">Detected province</label>
        <div className="province-search-shell">
          <input
            id="province-search"
            type="search"
            value={query}
            placeholder="Search Philippine provinces"
            autoComplete="off"
            onFocus={() => setIsOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setIsOpen(true);
            }}
          />
          {isOpen ? (
            <div className="province-search-results" role="listbox" aria-label="Philippine provinces">
              {filteredProvinces.length ? (
                filteredProvinces.map((province) => (
                  <button
                    key={province.id}
                    type="button"
                    className="province-search-option"
                    data-active={provinceId === province.id}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => selectProvince(province.id)}
                  >
                    <span>{province.name}</span>
                    <span className="province-search-meta">{province.hasContent ? "Available now" : "Preference only"}</span>
                  </button>
                ))
              ) : (
                <div className="province-search-empty">No Philippine province matched your search.</div>
              )}
            </div>
          ) : null}
        </div>
      </div>
      <div className="chip-row">
        {modeOptions.map((option) => (
          <button key={option} type="button" className="chip" data-active={mode === option} onClick={() => setMode(option)}>
            {option.replaceAll("_", " ")}
          </button>
        ))}
      </div>
      <p className="muted" style={{ margin: 0 }}>
        Selected province: <strong>{selectedProvinceLabel}</strong>
      </p>
      <p className="muted" style={{ margin: 0 }}>Persist locally for guests and mirror to `user_preferences` when the session is authenticated.</p>
    </div>
  );
}

export default ProvinceSelectorMain;
