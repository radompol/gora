import { getProvinceById, listDiscoveryContent } from "@/lib/data/repositories";
import { DiscoveryCard, DiscoveryMode } from "@/lib/types";

import HomeDiscoveryClient from "@/HomeDiscovery/HomeDiscoveryClient";

function toDiscoveryCards(content: Awaited<ReturnType<typeof listDiscoveryContent>>): DiscoveryCard[] {
  return [
    ...content.spots.map((item) => ({ id: item.id, type: "spot" as const, title: item.title, summary: item.summary, imageUrl: item.heroImage, href: `/spots/${item.slug}`, provinceId: item.provinceId, tags: item.tags, score: 1 })),
    ...content.clusterSpots.map((item) => ({ id: item.id, type: "cluster" as const, title: item.title, summary: item.summary, imageUrl: item.heroImage, href: `/clusters/${item.slug}`, provinceId: item.provinceId, tags: item.tags, score: 1 })),
    ...content.foodSpots.map((item) => ({ id: item.id, type: "food" as const, title: item.title, summary: item.summary, imageUrl: item.heroImage, href: `/food/${item.slug}`, provinceId: item.provinceId, tags: item.tags, score: 1 })),
    ...content.loopRoutes.map((item) => ({ id: item.id, type: "loop" as const, title: item.title, summary: item.summary, imageUrl: item.heroImage, href: `/loops/${item.slug}`, provinceId: item.provinceId, tags: item.tags, score: 1.2 })),
    ...content.adsMsmes.map((item) => ({ id: item.id, type: "ad" as const, title: item.title, summary: item.description, imageUrl: item.imageUrl, href: item.targetHref, provinceId: item.provinceId, tags: ["Sponsored"], score: 0.7 }))
  ];
}

export async function HomeDiscoveryMain(props: { selectedMode?: DiscoveryMode; provinceId?: string }) {
  const [content, province] = await Promise.all([
    listDiscoveryContent(),
    props.provinceId ? getProvinceById(props.provinceId) : Promise.resolve(undefined)
  ]);

  return (
    <HomeDiscoveryClient
      cards={toDiscoveryCards(content)}
      province={province}
      provinceId={props.provinceId}
      initialMode={props.selectedMode ?? "BALANCED"}
    />
  );
}

export default HomeDiscoveryMain;
