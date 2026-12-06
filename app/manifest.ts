import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ToolHub – Free Online Calculators & Converters",
    short_name: "ToolHub",
    description:
      "Fast, browser-based calculators, unit converters, and practical travel guides with zero signup.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
