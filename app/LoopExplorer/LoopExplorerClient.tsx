"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";

import { LoopRoute, Province } from "@/lib/types";

const vibeFilters = ["All Vibes", "Nature Escape", "Heritage Path", "Gourmet Trail", "Active Loop", "Stargazing"] as const;
const loopTypeOptions = ["Multi-Day Adventure", "Day Excursion", "Scenic Drive"] as const;
const ITEMS_PER_PAGE = 2;

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="nav-search-icon" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="nav-search-icon" aria-hidden="true">
      <path d="M4 7h16M7 12h10M10 17h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function getLoopTypeLabel(loop: LoopRoute) {
  if (loop.minDays > 1) return "Multi-Day Adventure";
  if (loop.routeComplexity === "easy") return "Day Excursion";
  return "Scenic Drive";
}

function matchesVibe(loop: LoopRoute, vibe: (typeof vibeFilters)[number]) {
  if (vibe === "All Vibes") return true;
  if (vibe === "Nature Escape") return loop.tags.some((tag) => ["viewpoint", "slow-travel", "cacao"].includes(tag));
  if (vibe === "Heritage Path") return loop.tags.some((tag) => ["heritage", "craft", "family"].includes(tag));
  if (vibe === "Gourmet Trail") return loop.foodWeight >= loop.locationWeight || loop.tags.some((tag) => ["food", "cacao"].includes(tag));
  if (vibe === "Active Loop") return loop.routeComplexity !== "easy";
  return loop.tags.some((tag) => ["weekend", "couples", "viewpoint"].includes(tag));
}

function difficultyScore(loop: LoopRoute) {
  if (loop.routeComplexity === "easy") return 25;
  if (loop.routeComplexity === "moderate") return 60;
  return 100;
}

export default function LoopExplorerClient(props: { loops: LoopRoute[]; provinces: Province[] }) {
  const [search, setSearch] = useState("");
  const [selectedVibe, setSelectedVibe] = useState<(typeof vibeFilters)[number]>("All Vibes");
  const [selectedProvinceId, setSelectedProvinceId] = useState(props.provinces[0]?.id ?? "");
  const [selectedLoopType, setSelectedLoopType] = useState<(typeof loopTypeOptions)[number]>("Multi-Day Adventure");
  const [difficultyLimit, setDifficultyLimit] = useState(60);
  const [currentPage, setCurrentPage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const deferredSearch = useDeferredValue(search);

  const filteredLoops = useMemo(() => {
    const needle = deferredSearch.trim().toLowerCase();

    return props.loops.filter((loop) => {
      const byProvince = !selectedProvinceId || loop.provinceId === selectedProvinceId;
      const byType = getLoopTypeLabel(loop) === selectedLoopType;
      const byDifficulty = difficultyScore(loop) <= difficultyLimit;
      const byVibe = matchesVibe(loop, selectedVibe);
      const bySearch =
        !needle ||
        loop.title.toLowerCase().includes(needle) ||
        loop.summary.toLowerCase().includes(needle) ||
        loop.tags.some((tag) => tag.toLowerCase().includes(needle));

      return byProvince && byType && byDifficulty && byVibe && bySearch;
    });
  }, [deferredSearch, difficultyLimit, props.loops, selectedLoopType, selectedProvinceId, selectedVibe]);

  const totalPages = Math.max(1, Math.ceil(filteredLoops.length / ITEMS_PER_PAGE));
  const visibleLoops = filteredLoops.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  function resetPagination() {
    setCurrentPage(1);
  }

  function toggleFavorite(loopId: string) {
    setFavoriteIds((current) => current.includes(loopId) ? current.filter((id) => id !== loopId) : [...current, loopId]);
  }

  function goToPage(page: number) {
    setCurrentPage(Math.min(totalPages, Math.max(1, page)));
  }

  return (
    <section className="section">
      <div className="container stack" style={{ gap: "2rem" }}>
        <div className="loops-hero">
          <div className="stack" style={{ gap: "1rem", maxWidth: "48rem" }}>
            <h1 className="loops-display-title">
              Find Your Next <span>Journey.</span>
            </h1>
            <p className="loops-display-copy">Discover curated tourism loops that blend adventure, culture, and hidden gems across the provinces.</p>
          </div>

          <div className="loops-mobile-searchbar">
            <label className="nav-search-shell loops-mobile-search">
              <SearchIcon />
              <input
                className="nav-search-input"
                type="search"
                placeholder="Search by vibe, taste, or trail"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  resetPagination();
                }}
              />
            </label>
            <button type="button" className="btn btn-primary loops-mobile-filter-btn" onClick={() => setShowMobileFilters((value) => !value)} suppressHydrationWarning>
              <FilterIcon />
              <span>Filters</span>
            </button>
          </div>

          <div className="loops-filter-row">
            {vibeFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="chip editorial-filter-chip"
                data-active={selectedVibe === filter}
                onClick={() => {
                  setSelectedVibe(filter);
                  resetPagination();
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="loops-layout">
          {showMobileFilters ? (
            <button
              type="button"
              className="loops-filter-backdrop"
              aria-label="Close filters"
              onClick={() => setShowMobileFilters(false)}
            />
          ) : null}

          <aside className={`loops-sidebar ${showMobileFilters ? "is-open" : ""}`}>
            <div className="loops-filter-drawer-header">
              <div className="stack" style={{ gap: "0.2rem" }}>
                <span className="eyebrow">Filters</span>
                <strong>Refine loops</strong>
              </div>
              <button
                type="button"
                className="loops-filter-close"
                aria-label="Close filters"
                onClick={() => setShowMobileFilters(false)}
              >
                ×
              </button>
            </div>
            <div className="stack" style={{ gap: "2rem" }}>
              <div className="stack" style={{ gap: "0.9rem" }}>
                <h3 className="editorial-filter-title">Province</h3>
                {props.provinces.map((province) => (
                  <label key={province.id} className="editorial-check-row">
                    <button
                      type="button"
                      className={`editorial-check ${selectedProvinceId === province.id ? "is-active" : ""}`}
                      onClick={() => {
                        setSelectedProvinceId(province.id);
                        resetPagination();
                      }}
                    >
                      {selectedProvinceId === province.id ? "✓" : ""}
                    </button>
                    <span>{province.name}</span>
                  </label>
                ))}
              </div>

              <div className="stack" style={{ gap: "0.9rem" }}>
                <h3 className="editorial-filter-title">Loop Type</h3>
                {loopTypeOptions.map((label) => (
                  <label key={label} className="editorial-radio-row">
                    <button
                      type="button"
                      className={`editorial-radio ${selectedLoopType === label ? "is-active" : ""}`}
                      onClick={() => {
                        setSelectedLoopType(label);
                        resetPagination();
                      }}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>

              <div className="stack" style={{ gap: "0.9rem" }}>
                <h3 className="editorial-filter-title">Difficulty</h3>
                <input
                  className="editorial-range"
                  type="range"
                  min={25}
                  max={100}
                  step={5}
                  value={difficultyLimit}
                  onChange={(event) => {
                    setDifficultyLimit(Number(event.target.value));
                    resetPagination();
                  }}
                />
                <div className="editorial-slider-labels">
                  <span>Relaxed</span>
                  <span>Epic</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="loops-main">
            <div className="loops-codex-card loops-codex-card-mobile">
              <span className="editorial-badge editorial-badge-cyan">Pro Guide</span>
              <h3 className="loops-codex-title">The GORA Codex</h3>
              <p className="editorial-body editorial-body-on-dark">Unlock secret stops, curated overlays, and sharper route context for your next loop.</p>
              <button type="button" className="loops-codex-button" suppressHydrationWarning>Open Gora Codex</button>
            </div>

            <div className="loops-list-header desktop-only">
              <p className="loops-results-copy">Showing <strong>{filteredLoops.length}</strong> loops in the active province set</p>
              <div className="loops-sort-pill">Sort by: <strong>Popularity</strong></div>
            </div>

            <div className="loops-card-grid">
              {visibleLoops.map((loop, index) => (
                <article key={loop.id} className="loop-editorial-card">
                  <div className="loop-editorial-media">
                    <Image src={loop.heroImage} alt={loop.title} fill className="cover-image" sizes="(max-width: 767px) 100vw, 50vw" />
                    <span className={`editorial-badge ${index % 2 === 0 ? "editorial-badge-secondary" : "editorial-badge-tertiary"}`}>
                      {index % 2 === 0 ? "Food-heavy" : "Discovery"}
                    </span>
                    <button type="button" className="loop-favorite-badge" onClick={() => toggleFavorite(loop.id)}>
                      {favoriteIds.includes(loop.id) ? "♥" : "♡"}
                    </button>
                  </div>
                  <div className="loop-editorial-body">
                    <div className="stack" style={{ gap: "0.8rem" }}>
                      <div className="stack" style={{ gap: "0.25rem" }}>
                        <h3 className="loop-editorial-title">{loop.title}</h3>
                        <p className="muted" style={{ margin: 0 }}>
                          {props.provinces.find((province) => province.id === loop.provinceId)?.name ?? "Province"} · {(index + 1.2).toFixed(1)} miles
                        </p>
                      </div>
                      <div className="loop-meta-row">
                        <span>{loop.stopCount} Stops</span>
                        <span>{loop.routeComplexity}</span>
                        <span>{loop.maxDays} Hours</span>
                      </div>
                      <p className="muted" style={{ margin: 0 }}>{loop.summary}</p>
                    </div>
                    <div className="loop-card-footer">
                      <div className="loop-participants">
                        <span className="loop-avatar" />
                        <span className="loop-avatar loop-avatar-second" />
                        <span className="loop-avatar-count">+{favoriteIds.includes(loop.id) ? 12 : 4}</span>
                      </div>
                      <Link href={`/loops/${loop.slug}`} className="editorial-inline-link">View Details</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="loops-pagination desktop-only">
              <button type="button" className="editorial-page-btn" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>‹</button>
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  type="button"
                  className={`editorial-page-btn ${currentPage === index + 1 ? "is-active" : ""}`}
                  onClick={() => goToPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button type="button" className="editorial-page-btn" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>›</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
