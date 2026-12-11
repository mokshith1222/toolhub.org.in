import { MetadataRoute } from "next";
import { GUIDES, HOSTED_TOOLS, SITE_URL, STATIC_ROUTES } from "@/lib/catalog";
import { CGPA_UNIVERSITY_PAGES } from "@/lib/cgpaPages";
import { FUEL_ROUTE_PAGES } from "@/lib/fuelRoutes";
import { REGIONAL_LAND_PAGES } from "@/lib/landPairs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.filter(
    (route) => route.sitemapInclude
  ).map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const toolEntries: MetadataRoute.Sitemap = HOSTED_TOOLS.map((tool) => ({
    url: `${SITE_URL}${tool.href}`,
    lastModified: new Date(tool.lastModified),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const regionalLandEntries: MetadataRoute.Sitemap = REGIONAL_LAND_PAGES.map((spec) => ({
    url: `${SITE_URL}/tools/land-area-converter/${spec.slug}`,
    lastModified: new Date("2026-12-06T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const cgpaUniversityEntries: MetadataRoute.Sitemap = CGPA_UNIVERSITY_PAGES.map((spec) => ({
    url: `${SITE_URL}/tools/cgpa-to-percentage/${spec.slug}`,
    lastModified: new Date("2026-12-06T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const fuelRouteEntries: MetadataRoute.Sitemap = FUEL_ROUTE_PAGES.map((route) => ({
    url: `${SITE_URL}/tools/fuel-cost-calculator/${route.slug}`,
    lastModified: new Date("2026-12-06T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const guideEntries: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${SITE_URL}${guide.href}`,
    lastModified: new Date(guide.lastModified),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...staticEntries,
    ...toolEntries,
    ...regionalLandEntries,
    ...cgpaUniversityEntries,
    ...fuelRouteEntries,
    ...guideEntries,
  ];
}
