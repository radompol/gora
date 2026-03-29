import Link from "next/link";

import { adsMsmes } from "@/lib/data/demoContent";

export function AdsShowcaseMain() {
  return (
    <div className="grid grid-2">
      {adsMsmes.map((ad) => (
        <article key={ad.id} className="surface-card" style={{ background: "linear-gradient(135deg, #ffffff 0%, #f6fbfb 100%)" }}>
          <div className="stack" style={{ gap: "1rem" }}>
            <span className="editorial-badge editorial-badge-secondary">Sponsored Partner</span>
            <div className="stack" style={{ gap: "0.55rem" }}>
              <h3 className="editorial-section-title" style={{ fontSize: "2rem" }}>{ad.title}</h3>
              <p className="editorial-body">{ad.description}</p>
            </div>
            <div className="button-row">
              <Link className="btn btn-primary" href={ad.targetHref}>{ad.ctaLabel}</Link>
              <span className="chip">Province-aware placement</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default AdsShowcaseMain;
