"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { DiscoveryCard, DiscoveryMode, Province } from "@/lib/types";
import { rankDiscoveryCards } from "@/services/discoveryRanking";

const modeLabels: Record<DiscoveryMode, string> = {
  FOOD_AND_LOCATIONS: "Food + Locations",
  EXPLORE_ALL: "Explore All",
  MORE_FOOD: "More Food",
  MORE_LOCATIONS: "More Locations",
  BALANCED: "Balanced"
};

const modes: DiscoveryMode[] = ["BALANCED", "FOOD_AND_LOCATIONS", "EXPLORE_ALL"];

function RoutePath() {
  return (
    <svg viewBox="0 0 220 40" className="route-path" aria-hidden="true">
      <path d="M6 24c26-28 52-28 78 0 26 28 52 28 78 0 14-15 29-22 52-20" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="province-pin-icon" aria-hidden="true">
      <path d="M12 21s6-5.6 6-11a6 6 0 1 0-12 0c0 5.4 6 11 6 11Z" fill="currentColor" />
      <circle cx="12" cy="10" r="2.4" fill="white" />
    </svg>
  );
}

function BalancedIcon() {
  return (
    <svg viewBox="0 0 24 24" className="editorial-mode-icon" aria-hidden="true">
      <path d="M5 8h14M8 12h8M10 16h4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

function FoodLocationIcon() {
  return (
    <svg viewBox="0 0 24 24" className="editorial-mode-icon" aria-hidden="true">
      <path d="M8 4v7M6 4v4M10 4v4M8 11v9M16 4v17M16 4c2.3 1.2 3.2 3.3 0 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function ExploreAllIcon() {
  return (
    <svg viewBox="0 0 24 24" className="editorial-mode-icon" aria-hidden="true">
      <path d="M14.5 5.5 8.8 8.2 6 14l5.8-2.8 2.7-5.7ZM12 12l6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function getModeIcon(mode: DiscoveryMode) {
  if (mode === "FOOD_AND_LOCATIONS") {
    return <FoodLocationIcon />;
  }
  if (mode === "EXPLORE_ALL") {
    return <ExploreAllIcon />;
  }
  return <BalancedIcon />;
}

interface HomeDiscoveryClientProps {
  cards: DiscoveryCard[];
  province?: Province;
  provinceId?: string;
  initialMode: DiscoveryMode;
}

export default function HomeDiscoveryClient(props: HomeDiscoveryClientProps) {
  const [selectedMode, setSelectedMode] = useState<DiscoveryMode>(props.initialMode);

  const rankedCards = useMemo(
    () => rankDiscoveryCards(props.cards, selectedMode, props.provinceId),
    [props.cards, props.provinceId, selectedMode]
  );

  const heroCard = rankedCards[0];
  const nearbyCards = rankedCards.slice(1, 4);
  const loopCards = rankedCards.filter((card) => card.type === "loop").slice(0, 4);
  const adCard = rankedCards.find((card) => card.type === "ad");

  if (!heroCard) {
    return null;
  }

  return (
    <section className="section">
      <div className="container stack" style={{ gap: "2rem" }}>
        <div className="editorial-topline">
          <div className="stack" style={{ gap: "0.6rem" }}>
            <span className="eyebrow">Currently exploring</span>
            <h2 className="editorial-province-title">
              <span className="editorial-ink-strong">{props.province?.name ?? "Nearby"}</span>
              <span className="editorial-ink-soft desktop-only"> Province</span>
              <span className="editorial-mobile-pin"><PinIcon /></span>
            </h2>
          </div>
        </div>

        <div className="editorial-mode-shell">
          <div className="editorial-mode-rail" role="tablist" aria-label="Discovery modes">
            {modes.map((mode) => (
              <button
                key={mode}
                type="button"
                role="tab"
                className="chip editorial-mode-tab"
                data-active={selectedMode === mode}
                aria-selected={selectedMode === mode}
                onClick={() => setSelectedMode(mode)}
              >
                <span className="editorial-mode-tab-inner">
                  <span className="editorial-mode-tab-icon">{getModeIcon(mode)}</span>
                  <span>{modeLabels[mode]}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="discovery-hero-layout">
          <Link href={heroCard.href} className="discovery-spotlight">
            <Image src={heroCard.imageUrl} alt={heroCard.title} fill className="cover-image" sizes="(max-width: 767px) 100vw, 66vw" />
            <div className="discovery-spotlight-overlay" />
            <div className="discovery-spotlight-body">
              <div className="tag-list">
                <span className="editorial-badge editorial-badge-secondary">Trending</span>
                {heroCard.tags.slice(0, 1).map((tag) => (
                  <span key={tag} className="editorial-badge editorial-badge-cyan">{tag}</span>
                ))}
              </div>
              <div className="stack" style={{ gap: "0.9rem" }}>
                <h3 className="editorial-card-title">{heroCard.title}</h3>
                <p className="editorial-body editorial-body-on-dark">{heroCard.summary}</p>
              </div>
              <div className="button-row discovery-spotlight-actions">
                <span className="btn btn-primary">Plan Visit</span>
                <span className="editorial-ghost-button">Save</span>
              </div>
              <div className="editorial-rating-row">
                <span>Popularity</span>
                <span>{heroCard.tags.slice(0, 4).join(" · ")}</span>
              </div>
            </div>
          </Link>

          <div className="discovery-side-column">
            {adCard ? (
              <Link href={adCard.href} className="discovery-partner-card">
                <span className="editorial-badge editorial-badge-secondary">Local Partner</span>
                <h3 className="discovery-partner-title" style={{ margin: 0 }}>{adCard.title}</h3>
                <p className="editorial-body editorial-body-on-dark" style={{ maxWidth: "26ch" }}>{adCard.summary}</p>
                <span className="editorial-partner-cta">Explore Partner</span>
              </Link>
            ) : null}

            <div className="discovery-nearby-card">
              <div className="discovery-panel-header">
                <h3 style={{ margin: 0 }}>Nearby Discoveries</h3>
                <Link href="/explore" className="editorial-map-link">View Map</Link>
              </div>
              <div className="stack" style={{ gap: "1rem" }}>
                {nearbyCards.map((card, index) => (
                  <Link key={card.id} href={card.href} className="nearby-item nearby-item-card">
                    <div className="nearby-thumb">
                      <Image src={card.imageUrl} alt={card.title} fill className="cover-image" sizes="64px" />
                    </div>
                    <div className="stack" style={{ gap: "0.25rem" }}>
                      <strong>{card.title}</strong>
                      <span className="muted">{index === 0 ? "0.4 km · Affordable" : index === 1 ? "12 km · Must see" : "8 mins drive · Discovery"}</span>
                    </div>
                    <span className="nearby-add-button">+</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <RoutePath />

        <div className="section-heading-split">
          <div>
            <h3 className="editorial-section-title">Curated Loops</h3>
            <p className="muted">Expertly designed routes for your next provincial adventure.</p>
          </div>
          <Link href="/loops" className="editorial-inline-link">View all loops</Link>
        </div>

        <div className="editorial-loop-grid">
          {loopCards.map((card, index) => (
            <Link key={card.id} href={card.href} className={`editorial-loop-card ${index === 3 ? "editorial-loop-card-outline" : ""}`}>
              <div className="editorial-loop-image">
                <Image src={card.imageUrl} alt={card.title} fill className="cover-image" sizes="(max-width: 767px) 84vw, 25vw" />
                <span className="editorial-distance-pill">{(index + 4).toFixed(1)} miles</span>
              </div>
              <div className="stack" style={{ gap: "0.75rem" }}>
                <div className="tag-list">
                  {card.tags.slice(0, 2).map((tag, tagIndex) => (
                    <span key={tag} className={`editorial-pill ${tagIndex === 0 ? "editorial-pill-secondary" : "editorial-pill-tertiary"}`}>{tag}</span>
                  ))}
                </div>
                <div className="stack" style={{ gap: "0.45rem" }}>
                  <h4 className="editorial-loop-title">{card.title}</h4>
                  <p className="muted" style={{ margin: 0 }}>{card.summary}</p>
                </div>
                <div className="editorial-loop-footer">
                  <span className="muted">{index === 0 ? "2k done" : index === 1 ? "840 done" : index === 2 ? "1.5k done" : "Featured"}</span>
                  <span className="editorial-circle-link">›</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
