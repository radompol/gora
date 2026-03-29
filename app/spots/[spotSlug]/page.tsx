import Image from "next/image";
import { notFound } from "next/navigation";

import { getSpotBySlug } from "@/lib/data/repositories";
import { buildJsonLd, buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ spotSlug: string }> }) {
  const { spotSlug } = await params;
  const spot = await getSpotBySlug(spotSlug);

  return buildMetadata({
    title: spot ? spot.title : "Spot not found",
    description: spot ? spot.summary : "Requested spot page could not be found.",
    pathname: `/spots/${spotSlug}`,
    image: spot?.heroImage
  });
}

export default async function SpotPage({ params }: { params: Promise<{ spotSlug: string }> }) {
  const { spotSlug } = await params;
  const spot = await getSpotBySlug(spotSlug);

  if (!spot) {
    notFound();
  }

  const jsonLd = buildJsonLd({
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: spot.title,
    description: spot.summary
  });

  return (
    <section className="section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="container surface-card stack">
        <div style={{ position: "relative", aspectRatio: "16 / 8", overflow: "hidden", borderRadius: "1rem" }}>
          <Image src={spot.heroImage} alt={spot.title} fill style={{ objectFit: "cover" }} />
        </div>
        <h1 style={{ margin: 0 }}>{spot.title}</h1>
        <p className="muted" style={{ margin: 0 }}>{spot.summary}</p>
        <div className="tag-list">{spot.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      </div>
    </section>
  );
}
