import { notFound } from "next/navigation";

import HomeDiscoveryMain from "@/HomeDiscovery/HomeDiscovery_main";
import SharedUIMain from "@/SharedUI/SharedUI_main";
import { getProvinceBySlug } from "@/lib/data/repositories";
import { buildJsonLd, buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ provinceSlug: string }> }) {
  const { provinceSlug } = await params;
  const province = await getProvinceBySlug(provinceSlug);

  return buildMetadata({
    title: province ? `${province.name} rural tourism guide` : "Province not found",
    description: province ? province.summary : "Requested province page could not be found.",
    pathname: `/province/${provinceSlug}`,
    image: province?.heroImage
  });
}

export default async function ProvincePage({ params }: { params: Promise<{ provinceSlug: string }> }) {
  const { provinceSlug } = await params;
  const province = await getProvinceBySlug(provinceSlug);

  if (!province) {
    notFound();
  }

  const jsonLd = buildJsonLd({
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: province.name,
    description: province.summary
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <SharedUIMain eyebrow="Province Landing" title={province.name} description={province.summary}>
        <HomeDiscoveryMain provinceId={province.id} />
      </SharedUIMain>
    </>
  );
}
