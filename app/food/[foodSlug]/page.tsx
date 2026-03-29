import { notFound } from "next/navigation";

import { AppCard } from "@/components/ui";
import { getFoodBySlug } from "@/lib/data/repositories";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ foodSlug: string }> }) {
  const { foodSlug } = await params;
  const food = await getFoodBySlug(foodSlug);

  return buildMetadata({
    title: food ? food.title : "Food not found",
    description: food ? food.summary : "Requested food page could not be found.",
    pathname: `/food/${foodSlug}`,
    image: food?.heroImage
  });
}

export default async function FoodPage({ params }: { params: Promise<{ foodSlug: string }> }) {
  const { foodSlug } = await params;
  const food = await getFoodBySlug(foodSlug);

  if (!food) {
    notFound();
  }

  return (
    <section className="section">
      <div className="container">
        <AppCard title={food.title} summary={food.summary} imageUrl={food.heroImage} tags={food.tags} />
      </div>
    </section>
  );
}
