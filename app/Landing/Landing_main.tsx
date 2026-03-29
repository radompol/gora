import Image from "next/image";
import Link from "next/link";

import { provinces } from "@/lib/data/demoContent";

export function LandingMain() {
  const heroProvince = provinces[0];

  return (
    <section className="landing-hero-section">
      <div className="container">
        <div className="landing-hero-frame">
          <Image src={heroProvince.heroImage} alt={heroProvince.name} fill priority className="cover-image" />
          <div className="landing-hero-haze" />
          <div className="landing-hero-content">
            <span className="editorial-badge editorial-badge-secondary">Your Digital Wayfinder</span>
            <h1 className="landing-display-title">
              Discover the <span>Unseen Path.</span>
            </h1>
            <p className="landing-display-copy">
              Step away from the crowded trails. Explore curated rural escapes and authentic provincial loops designed for the modern wanderer.
            </p>
            <div className="button-row">
              <Link className="btn btn-primary" href="/explore">Enable Location</Link>
              <Link className="btn btn-secondary" href={`/province/${heroProvince.slug}`}>Explore by Province</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandingMain;
