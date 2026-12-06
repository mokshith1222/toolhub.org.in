import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import HomeToolExplorer from "@/components/HomeToolExplorer";
import JsonLd from "@/components/JsonLd";
import { CGPA_SCHEMES, LAND_UNITS, convertLandArea } from "@/lib/calculators";
import { EXTERNAL_TOOLS, GUIDES, HOSTED_TOOLS, SITE_URL } from "@/lib/catalog";
import { CGPA_UNIVERSITY_PAGES } from "@/lib/cgpaPages";
import { formatAdaptiveIn } from "@/lib/format";
import { FUEL_ROUTE_PAGES } from "@/lib/fuelRoutes";
import { REGIONAL_LAND_PAGES } from "@/lib/landPairs";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "All Free Web Calculators & Unit Converters",
  description:
    "Browse free Indian browser tools on ToolHub: Land Area, Fuel Cost, SIP & Step-Up, Loan EMI, GST, CGPA to Percentage, Exam Age, Word Counter & Speed.",
  path: "/tools",
});

const directorySchemaItems = [
  ...HOSTED_TOOLS.map((tool) => ({
    name: tool.name,
    url: `${SITE_URL}${tool.href}`,
    description: tool.description,
  })),
  ...REGIONAL_LAND_PAGES.map((spec) => ({
    name: spec.title,
    url: `${SITE_URL}/tools/land-area-converter/${spec.slug}`,
    description: spec.metaDescription,
  })),
  ...CGPA_UNIVERSITY_PAGES.map((uni) => ({
    name: uni.title,
    url: `${SITE_URL}/tools/cgpa-to-percentage/${uni.slug}`,
    description: uni.metaDescription,
  })),
  ...FUEL_ROUTE_PAGES.map((route) => ({
    name: route.title,
    url: `${SITE_URL}/tools/fuel-cost-calculator/${route.slug}`,
    description: route.metaDescription,
  })),
  ...GUIDES.map((guide) => ({
    name: guide.title,
    url: `${SITE_URL}${guide.href}`,
    description: guide.description,
  })),
];

const toolsCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "All Free Web Calculators & Unit Converters",
  description:
    "Complete directory of free client-side Indian calculators, regional land converters, university CGPA pages, highway fuel calculators, and guides hosted on ToolHub.",
  url: `${SITE_URL}/tools`,
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "ToolHub",
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: directorySchemaItems.length,
    itemListElement: directorySchemaItems.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      url: entry.url,
      description: entry.description,
    })),
  },
};

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={toolsCollectionSchema} />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools" }]} />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2.5 tracking-tight">
            Free Online Tools Directory
          </h1>
          <p className="text-gray-300 max-w-3xl text-sm sm:text-base leading-relaxed">
            Every utility on ToolHub runs directly inside your web browser. Search
            all interactive calculators below or jump directly to specialized Indian
            regional land converters, university CGPA tools, highway fuel routes,
            and step-by-step formula guides.
          </p>
        </header>

        <HomeToolExplorer
          hostedTools={HOSTED_TOOLS}
          externalTools={EXTERNAL_TOOLS}
        />

        {/* 1. Indian Regional State Land Converters (12) */}
        <section
          aria-labelledby="dir-land-heading"
          className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2
                id="dir-land-heading"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                Indian Regional State Land Converters ({REGIONAL_LAND_PAGES.length})
              </h2>
              <p className="text-xs sm:text-sm text-gray-400">
                Pre-configured state conversion tables for Bigha, Guntha, Cent, Ground,
                Ankanam, Kanal, Marla, Katha, Gaj, Acre, and Hectare.
              </p>
            </div>
            <Link
              href="/tools/land-area-converter"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Main Land Converter →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {REGIONAL_LAND_PAGES.map((spec) => {
              const oneUnit = convertLandArea(1, spec.fromUnit);
              const fromDef = LAND_UNITS[spec.fromUnit];
              const toDef = LAND_UNITS[spec.toUnit];
              return (
                <Link
                  key={spec.slug}
                  href={`/tools/land-area-converter/${spec.slug}`}
                  className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                    {spec.badge}
                  </span>
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
                    {spec.title}
                  </h3>
                  <span className="text-xs text-gray-400 font-mono mt-auto pt-1">
                    1 {fromDef.shortLabel} ={" "}
                    {oneUnit.valid ? formatAdaptiveIn(oneUnit.results[spec.toUnit]) : "—"}{" "}
                    {toDef.shortLabel}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2. University & Board CGPA Converters (6) */}
        <section
          aria-labelledby="dir-cgpa-heading"
          className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2
                id="dir-cgpa-heading"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                University &amp; Board CGPA Converters ({CGPA_UNIVERSITY_PAGES.length})
              </h2>
              <p className="text-xs sm:text-sm text-gray-400">
                Dedicated Indian university CGPA-to-percentage and reverse percentage
                tools with official ordinance summaries.
              </p>
            </div>
            <Link
              href="/tools/cgpa-to-percentage"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              All CGPA Scales →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CGPA_UNIVERSITY_PAGES.map((uni) => (
              <Link
                key={uni.slug}
                href={`/tools/cgpa-to-percentage/${uni.slug}`}
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  {uni.badge}
                </span>
                <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
                  {uni.title}
                </h3>
                <span className="text-xs text-gray-400 font-mono mt-auto pt-1">
                  {CGPA_SCHEMES[uni.schemeId].formulaLabel}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Indian Highway Fuel Cost Calculators (6) */}
        <section
          aria-labelledby="dir-fuel-routes-heading"
          className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2
                id="dir-fuel-routes-heading"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                Indian Highway Fuel Cost Calculators ({FUEL_ROUTE_PAGES.length})
              </h2>
              <p className="text-xs sm:text-sm text-gray-400">
                Pre-filled distance, round-trip toggle, Petrol/Diesel/CNG/EV comparisons,
                and passenger bill split for popular Indian road corridors.
              </p>
            </div>
            <Link
              href="/tools/fuel-cost-calculator"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Custom Fuel Trip →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FUEL_ROUTE_PAGES.map((route) => (
              <Link
                key={route.slug}
                href={`/tools/fuel-cost-calculator/${route.slug}`}
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                  {route.badge}
                </span>
                <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
                  {route.title}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-1">
                  {route.corridorName}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Practical Guides (4) */}
        <section
          aria-labelledby="dir-guides-heading"
          className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2
                id="dir-guides-heading"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                Practical Guides ({GUIDES.length})
              </h2>
              <p className="text-xs sm:text-sm text-gray-400">
                Worked formulas and verification checklists for running cost per km,
                regional land units, CGPA rules, and 100 km petrol math.
              </p>
            </div>
            <Link
              href="/guides"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              All Guides →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={guide.href}
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-5 rounded-xl transition-all group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${guide.badgeColor}`}
                  >
                    {guide.badge}
                  </span>
                  <span className="text-xs text-gray-400">{guide.readTime}</span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors mb-1.5 leading-snug">
                  {guide.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mt-auto">
                  {guide.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
