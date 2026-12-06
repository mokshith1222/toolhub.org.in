import type { Metadata } from "next";
import Link from "next/link";
import HomeToolExplorer from "@/components/HomeToolExplorer";
import JsonLd from "@/components/JsonLd";
import { CGPA_SCHEMES } from "@/lib/calculators";
import {
  EXTERNAL_TOOLS,
  GUIDES,
  HOSTED_TOOLS,
  LOGO_URL,
  SITE_URL,
} from "@/lib/catalog";
import { CGPA_UNIVERSITY_PAGES } from "@/lib/cgpaPages";
import { FUEL_ROUTE_PAGES } from "@/lib/fuelRoutes";
import { REGIONAL_LAND_PAGES } from "@/lib/landPairs";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "ToolHub India – Free Land, Fuel, CGPA & EMI Tools",
  absoluteTitle: true,
  description:
    "Free Indian calculators: Land Area (Bigha/Guntha/Cent), Fuel Cost, SIP, Loan EMI, GST, CGPA to Percentage & Exam Age tools in your browser. Zero signup.",
  path: "/",
});

const POPULAR_LAND_SLUGS = [
  "bigha-to-sq-ft-uttar-pradesh",
  "guntha-to-sq-ft-maharashtra",
  "cent-to-sq-ft-kerala-tamil-nadu",
  "bigha-to-sq-ft-west-bengal",
  "vigha-to-sq-ft-gujarat",
  "ground-to-sq-ft-tamil-nadu",
  "ankanam-to-sq-ft-andhra-pradesh",
  "gaj-to-sq-ft-delhi-ncr-north-india",
] as const;

const popularLandPages = POPULAR_LAND_SLUGS.map((slug) =>
  REGIONAL_LAND_PAGES.find((spec) => spec.slug === slug)
).filter((spec): spec is (typeof REGIONAL_LAND_PAGES)[number] =>
  Boolean(spec)
);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "ToolHub",
      description:
        "Free browser-based calculators, unit converters, and practical guides for India and everyday use.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "ToolHub",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
        width: 512,
        height: 512,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "mokshithnaik67@gmail.com",
        url: `${SITE_URL}/contact`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Above-the-Fold Compact Header + Live Tool Directory */}
      <section className="pt-6 sm:pt-8 pb-12 px-4" id="tools">
        <div className="max-w-6xl mx-auto">
          <header className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Indian Online Calculators &amp;{" "}
              <span className="text-blue-400">Unit Converters</span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Free, client-side Indian calculators &amp; converters — zero
              login, instant results.
            </p>
          </header>

          <HomeToolExplorer
            hostedTools={HOSTED_TOOLS}
            externalTools={EXTERNAL_TOOLS}
          />
        </div>
      </section>

      {/* Popular Indian Regional Land Converters */}
      <section className="pb-12 px-4" aria-labelledby="regional-land-heading">
        <div className="max-w-6xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2
                id="regional-land-heading"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                Popular Indian Regional Land Converters
              </h2>
              <p className="text-sm text-gray-400">
                State-specific conversion charts and revenue caveats for plots
                and agricultural holdings across India.
              </p>
            </div>
            <Link
              href="/tools/land-area-converter"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              All Land Units →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {popularLandPages.map((spec) => (
              <Link
                key={spec.slug}
                href={`/tools/land-area-converter/${spec.slug}`}
                className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-colors group flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                  {spec.badge}
                </span>
                <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
                  {spec.title}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-1">
                  {spec.regionLabel} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* High-Demand Student & Highway Quick-Access Panel */}
      <section className="pb-12 px-4" aria-labelledby="student-highway-heading">
        <div className="max-w-6xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2
                id="student-highway-heading"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                Student CGPA &amp; Highway Route Quick-Access
              </h2>
              <p className="text-sm text-gray-400">
                1-click access to India&apos;s top university CGPA formulas and
                popular intercity fuel cost calculators.
              </p>
            </div>
            <Link
              href="/tools"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Full Tools Directory →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* University CGPA Converters (6) */}
            <div className="bg-gray-950/70 border border-gray-800 rounded-xl p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300">
                  🎓 University CGPA Converters (6)
                </h3>
                <Link
                  href="/tools/cgpa-to-percentage"
                  className="text-xs font-semibold text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  All Scales →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CGPA_UNIVERSITY_PAGES.map((uni) => (
                  <Link
                    key={uni.slug}
                    href={`/tools/cgpa-to-percentage/${uni.slug}`}
                    className="p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-blue-500/50 transition-colors group flex flex-col gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {uni.shortName}
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      {CGPA_SCHEMES[uni.schemeId].formulaLabel}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Indian Highway Routes (6) */}
            <div className="bg-gray-950/70 border border-gray-800 rounded-xl p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-300">
                  ⛽ Indian Highway Fuel Calculators (6)
                </h3>
                <Link
                  href="/tools/fuel-cost-calculator"
                  className="text-xs font-semibold text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Custom Route →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FUEL_ROUTE_PAGES.map((route) => (
                  <Link
                    key={route.slug}
                    href={`/tools/fuel-cost-calculator/${route.slug}`}
                    className="p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-blue-500/50 transition-colors group flex flex-col gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {route.fromCity} → {route.toCity}
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      {route.distanceKm} km · {route.estimatedDriveHours}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Guides */}
      <section className="pb-14 px-4" aria-labelledby="practical-guides-heading">
        <div className="max-w-6xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2
                id="practical-guides-heading"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                Practical Fuel, Property &amp; Education Guides
              </h2>
              <p className="text-sm text-gray-400">
                Step-by-step formulas, Indian land unit references, CGPA rules,
                and real-world driving cost comparisons.
              </p>
            </div>
            <Link
              href="/guides"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Browse All Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={guide.href}
                className="p-5 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${guide.badgeColor}`}
                  >
                    {guide.badge}
                  </span>
                  <span className="text-xs text-gray-400">
                    {guide.readTime}
                  </span>
                </div>
                <h3 className="text-white font-bold text-base group-hover:text-blue-400 transition-colors mb-1.5 leading-snug">
                  {guide.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mt-auto">
                  {guide.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-14 px-4 bg-gray-900/50 border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-8">
            Why Use ToolHub?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🌐",
                title: "Client-Side Processing",
                desc: "Calculations run directly inside your browser via local JavaScript. Inputs are processed on your device.",
              },
              {
                icon: "🔒",
                title: "Privacy Focused",
                desc: "No user accounts or server uploads of calculation inputs. Your numbers and conversions remain on your device.",
              },
              {
                icon: "⚡",
                title: "Zero Setup Needed",
                desc: "No mobile app installation, no sign-in walls, and no paywalls. Open the website and start working immediately.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center"
              >
                <div className="text-4xl mb-3" aria-hidden="true">
                  {f.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
