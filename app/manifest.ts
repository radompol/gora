import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GORA",
    short_name: "GORA",
    description: "Rural tourism discovery and itinerary planning platform.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f1e7",
    theme_color: "#2b7a4b",
    icons: [
      { src: "/gora-logo-tab.png", sizes: "768x768", type: "image/png" }
    ]
  };
}
