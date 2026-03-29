import { Metadata } from "next";

import { appConfig } from "@/lib/config";

export function buildCanonical(pathname: string): string {
  return `${appConfig.siteUrl}${pathname}`;
}

export function buildMetadata(input: { title: string; description: string; pathname: string; image?: string }): Metadata {
  const canonical = buildCanonical(input.pathname);
  return {
    title: `${input.title} | ${appConfig.name}`,
    description: input.description,
    alternates: { canonical },
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      type: "website",
      images: input.image ? [{ url: input.image }] : undefined
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: input.image ? [input.image] : undefined
    }
  };
}

export function buildJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data);
}
