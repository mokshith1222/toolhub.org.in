import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ToolHub India – Free Online Calculators & Converters",
    short_name: "ToolHub",
    description:
      "Fast, browser-based Indian calculators, unit converters, and practical travel & property guides with zero signup.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#2563eb",
    categories: ["utilities", "finance", "education"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
