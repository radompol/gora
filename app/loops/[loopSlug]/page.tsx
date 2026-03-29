import { notFound } from "next/navigation";

import AccommodationFinderMain from "@/AccommodationFinder/AccommodationFinder_main";
import LoopDetailsMain from "@/LoopDetails/LoopDetails_main";
import MapViewMain from "@/MapView/MapView_main";
import { getLoopBySlug, getLoopStops, listAccommodationByProvince } from "@/lib/data/repositories";
import { buildJsonLd, buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ loopSlug: string }> }) {
  const { loopSlug } = await params;
  const loop = await getLoopBySlug(loopSlug);

  return buildMetadata({
    title: loop ? loop.title : "Loop not found",
    description: loop ? loop.summary : "Requested loop page could not be found.",
    pathname: `/loops/${loopSlug}`,
    image: loop?.heroImage
  });
}

export default async function LoopPage({ params }: { params: Promise<{ loopSlug: string }> }) {
  const { loopSlug } = await params;
  const loop = await getLoopBySlug(loopSlug);

  if (!loop) {
    notFound();
  }

  const [stops, accommodations] = await Promise.all([
    getLoopStops(loop.id),
    listAccommodationByProvince(loop.provinceId)
  ]);

  const jsonLd = buildJsonLd({
    "@context": "https://schema.org",
    "@type": "Trip",
    name: loop.title,
    description: loop.summary
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <LoopDetailsMain loop={loop} stops={stops} />
      <section className="section">
        <div className="container grid grid-2">
          <MapViewMain stops={stops} />
          <AccommodationFinderMain items={accommodations} visible={loop.maxDays > 1} />
        </div>
      </section>
    </>
  );
}
