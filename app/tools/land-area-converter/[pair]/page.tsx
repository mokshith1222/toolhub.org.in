import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import LandAreaConverter from "@/components/LandAreaConverter";
import { LAND_UNITS, convertLandArea } from "@/lib/calculators";
import { SITE_URL } from "@/lib/catalog";
import { formatAdaptiveIn } from "@/lib/format";
import {
  REGIONAL_LAND_PAGES,
  REGIONAL_LAND_QUANTITIES,
  getRegionalLandSpec,
} from "@/lib/landPairs";
import { createPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams(): { pair: string }[] {
  return REGIONAL_LAND_PAGES.map((spec) => ({ pair: spec.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pair: string }>;
}): Promise<Metadata> {
  const { pair } = await params;
  const spec = getRegionalLandSpec(pair);
  if (!spec) {
    notFound();
  }

  return createPageMetadata({
    title: spec.metaTitle,
    absoluteTitle: spec.metaTitle.length > 48,
    ogTitle: `${spec.metaTitle} | ToolHub`,
    description: spec.metaDescription,
    path: `/tools/land-area-converter/${spec.slug}`,
  });
}

export default async function RegionalLandPairPage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const spec = getRegionalLandSpec(pair);
  if (!spec) {
    notFound();
  }

  const fromDef = LAND_UNITS[spec.fromUnit];
  const oneUnitConv = convertLandArea(1, spec.fromUnit);
  const pageUrl = `${SITE_URL}/tools/land-area-converter/${spec.slug}`;

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: spec.h1,
    url: pageUrl,
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    isAccessibleForFree: true,
    inLanguage: "en-IN",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    description: spec.metaDescription,
  };

  const currentIdx = REGIONAL_LAND_PAGES.findIndex((p) => p.slug === spec.slug);
  const rotatedSiblings =
    currentIdx >= 0
      ? [
          ...REGIONAL_LAND_PAGES.slice(currentIdx + 1),
          ...REGIONAL_LAND_PAGES.slice(0, currentIdx),
        ]
      : REGIONAL_LAND_PAGES.filter((p) => p.slug !== spec.slug);
  const siblingPages = rotatedSiblings.slice(0, 6);

  const tableRows = REGIONAL_LAND_QUANTITIES.map((qty) => ({
    qty,
    conversion: convertLandArea(qty, spec.fromUnit),
  }));

  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Land Area Converter", href: "/tools/land-area-converter" },
            { name: spec.title },
          ]}
        />

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block text-xs uppercase tracking-wider font-semibold text-blue-300 bg-blue-950/70 border border-blue-800/70 px-3 py-1 rounded-full">
              {spec.badge}
            </span>
            <span className="inline-block text-xs font-medium text-gray-300 bg-gray-900 border border-gray-800 px-3 py-1 rounded-full">
              {spec.regionLabel}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            {spec.h1}
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mb-4">
            {spec.leadSummary}
          </p>
          <div className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-300 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-white">Exact Conversion Key ({spec.regionLabel}):</strong>{" "}
              <span className="font-mono text-blue-300">
                1 {fromDef.shortLabel} = {formatAdaptiveIn(fromDef.sqftPerUnit)} sq ft
              </span>
            </span>
            <span className="text-gray-400">
              {oneUnitConv.valid ? `${formatAdaptiveIn(oneUnitConv.results.sqm)} sq m` : ""} · Instant Browser Tool
            </span>
          </div>
        </header>

        {/* Pre-Configured Interactive Land Area Converter */}
        <LandAreaConverter
          initialUnit={spec.fromUnit}
          initialValue={spec.defaultInput}
          highlightUnits={spec.highlightUnits}
        />

        {/* SSR Quick Conversion Reference Table (1 to 100 units) */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            {spec.regionLabel}: {fromDef.name} Quick Conversion Chart (1–100)
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Standardized equivalents for 1 to 100 {fromDef.name} ({fromDef.shortLabel}) under{" "}
            <strong className="text-gray-200">{spec.regionLabel}</strong>.
          </p>
          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label={`${spec.title} quick conversion table`}
            className="overflow-x-auto border border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Conversion table for 1, 2, 5, 10, 20, 50, and 100 {fromDef.name} into{" "}
                {spec.highlightUnits.map((u) => LAND_UNITS[u].name).join(", ")}
              </caption>
              <thead className="bg-gray-950 text-gray-400 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    {fromDef.name} ({fromDef.shortLabel})
                  </th>
                  {spec.highlightUnits.map((unit) => (
                    <th key={unit} scope="col" className="p-3.5 text-right whitespace-nowrap">
                      {LAND_UNITS[unit].name} ({LAND_UNITS[unit].shortLabel})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60 font-mono tabular-nums">
                {tableRows.map(({ qty, conversion }) => (
                  <tr key={qty}>
                    <th
                      scope="row"
                      className="p-3.5 font-sans font-semibold text-white whitespace-nowrap"
                    >
                      {qty} {fromDef.shortLabel}
                    </th>
                    {spec.highlightUnits.map((unit) => (
                      <td key={unit} className="p-3.5 text-right whitespace-nowrap text-gray-200">
                        {conversion.valid ? formatAdaptiveIn(conversion.results[unit]) : "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Worked Real-World Plot Scenario & Local Caveats */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-2">
            {spec.workedExampleTitle}
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            {spec.workedExampleBody}
          </p>
        </section>

        {/* Regional Revenue Document & Legal Caveat Cards */}
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-base font-bold text-blue-300 mb-2 flex items-center gap-2">
              <span aria-hidden="true">📄</span> Revenue Record &amp; Document Context
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {spec.localDocumentNote}
            </p>
          </div>

          <div className="bg-yellow-950/30 border border-yellow-800/50 rounded-2xl p-6">
            <h2 className="text-base font-bold text-yellow-200 mb-2 flex items-center gap-2">
              <span aria-hidden="true">⚠️</span> Regional &amp; Legal Verification Caveat
            </h2>
            <p className="text-xs sm:text-sm text-yellow-100/90 leading-relaxed">
              {spec.legalCaveat}
            </p>
          </div>
        </section>

        {/* Formula & Methodology Verification */}
        <FormulaVerificationNote
          formulaSummary={`1 ${fromDef.name} (${fromDef.shortLabel}) = ${formatAdaptiveIn(fromDef.sqftPerUnit)} sq ft (${oneUnitConv.valid ? formatAdaptiveIn(oneUnitConv.results.sqm) : "—"} sq m), derived from the exact International Foot (1 ft = 0.3048 m; 1 sq ft = 0.09290304 sq m).`}
          sourceNote={`Convention: ${spec.regionLabel}. Statutory Indian revenue extracts (7/12, Khatauni, RTC, Patta) use metric Hectares, Ares, and Square Meters under DILRMP.`}
        />

        {/* FAQs */}
        <FaqSection items={spec.faqs} />

        {/* Related Indian State Land Converters & Finance Tools */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-2">
            Related Indian State Land Converters &amp; Finance Tools
          </h2>
          <p className="text-xs text-gray-400 mb-5">
            Compare land measurement standards across neighboring Indian states or budget property registration and loan EMIs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {siblingPages.map((sibling) => {
              const sibConv = convertLandArea(1, sibling.fromUnit);
              const sibFrom = LAND_UNITS[sibling.fromUnit];
              const sibTo = LAND_UNITS[sibling.toUnit];
              return (
                <Link
                  key={sibling.slug}
                  href={`/tools/land-area-converter/${sibling.slug}`}
                  className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1">
                    {sibling.badge}
                  </div>
                  <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {sibling.title}
                  </div>
                  <div className="text-xs text-gray-400 font-mono mt-1.5">
                    1 {sibFrom.shortLabel} ={" "}
                    {sibConv.valid ? formatAdaptiveIn(sibConv.results[sibling.toUnit]) : "—"}{" "}
                    {sibTo.shortLabel}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="pt-5 border-t border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href="/tools/land-area-converter"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📐</span> All-India Land Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert freely across all 15 standard and regional Indian land units.
              </div>
            </Link>
            <Link
              href="/guides/land-area-units-india-bigha-guntha-cent"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📖</span> Indian Land Units Guide
              </div>
              <div className="text-xs text-gray-400 mt-1">
                State-by-state Bigha, Guntha, Cent, 7/12 extract, and RERA checklist.
              </div>
            </Link>
            <Link
              href="/tools/loan-emi-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🏦</span> Plot &amp; Home Loan EMI
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Calculate monthly property loan EMIs and repayment schedules in ₹.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
