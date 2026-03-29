import { notFound } from "next/navigation";

import { AppCard } from "@/components/ui";
import { getClusterBySlug } from "@/lib/data/repositories";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ clusterSlug: string }> }) {
  const { clusterSlug } = await params;
  const cluster = await getClusterBySlug(clusterSlug);

  return buildMetadata({
    title: cluster ? cluster.title : "Cluster not found",
    description: cluster ? cluster.summary : "Requested cluster page could not be found.",
    pathname: `/clusters/${clusterSlug}`,
    image: cluster?.heroImage
  });
}

export default async function ClusterPage({ params }: { params: Promise<{ clusterSlug: string }> }) {
  const { clusterSlug } = await params;
  const cluster = await getClusterBySlug(clusterSlug);

  if (!cluster) {
    notFound();
  }

  return (
    <section className="section">
      <div className="container">
        <AppCard title={cluster.title} summary={cluster.summary} imageUrl={cluster.heroImage} tags={cluster.tags} />
      </div>
    </section>
  );
}
