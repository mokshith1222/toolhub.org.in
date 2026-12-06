import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CgpaCalculator from "@/components/CgpaCalculator";
import FaqSection from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import { CGPA_SCHEMES, convertCgpaToPercentage } from "@/lib/calculators";
import { SITE_URL } from "@/lib/catalog";
import { CGPA_UNIVERSITY_PAGES, getCgpaUniversityBySlug } from "@/lib/cgpaPages";
import { createPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ university: string }[]> {
  return CGPA_UNIVERSITY_PAGES.map((spec) => ({ university: spec.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ university: string }>;
}): Promise<Metadata> {
  const { university } = await params;
  const spec = getCgpaUniversityBySlug(university);
  if (!spec) {
    notFound();
  }

  return createPageMetadata({
    title: spec.metaTitle,
    description: spec.metaDescription,
    path: `/tools/cgpa-to-percentage/${spec.slug}`,
  });
}

function getIndicativeClassBand(pct: number): string {
  if (pct >= 75) return "First Class with Distinction (≥ 75%)";
  if (pct >= 60) return "First Class / Division (60% – 74.99%)";
  if (pct >= 50) return "Second Class / Division (50% – 59.99%)";
  if (pct >= 40) return "Pass / Third Class (40% – 49.99%)";
  return "Below 40% (Check university pass rules)";
}

export default async function CgpaUniversityPage({
  params,
}: {
  params: Promise<{ university: string }>;
}) {
  const { university } = await params;
  const spec = getCgpaUniversityBySlug(university);
  if (!spec) {
    notFound();
  }

  const scheme = CGPA_SCHEMES[spec.schemeId];
  const pageUrl = `${SITE_URL}/tools/cgpa-to-percentage/${spec.slug}`;
  const siblingUniversities = CGPA_UNIVERSITY_PAGES.filter((s) => s.slug !== spec.slug);

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: spec.title,
    url: pageUrl,
    applicationCategory: "EducationalApplication",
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

  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "CGPA Calculator", href: "/tools/cgpa-to-percentage" },
            { name: spec.shortName },
          ]}
        />

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block text-xs uppercase tracking-wider font-semibold text-blue-300 bg-blue-950/70 border border-blue-800/70 px-3 py-1 rounded-full">
              {spec.badge}
            </span>
            <span className="inline-block text-xs font-mono font-medium text-gray-200 bg-gray-900 border border-gray-800 px-3 py-1 rounded-full">
              {scheme.formulaLabel}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            {spec.title}
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            {spec.heroSummary}
          </p>
        </header>

        {/* Pre-Configured Interactive CGPA Calculator */}
        <CgpaCalculator initialSchemeId={spec.schemeId} />

        {/* Official Rule & Circular Guidance */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Official {spec.shortName} Rule &amp; Circular Guidance
          </h2>

          <div className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1.5">
              Official Formula Summary
            </div>
            <p className="font-mono text-sm sm:text-base text-yellow-300 mb-2">
              {spec.officialRuleSummary}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-300">
              <span>
                <strong className="text-white">Inverse Formula:</strong>{" "}
                <code className="text-blue-300">{scheme.inverseFormulaLabel}</code>
              </span>
              <span>
                <strong className="text-white">Supported Range:</strong> {scheme.minCgpa}–
                {scheme.maxCgpa} CGPA ({scheme.minPct}%–{scheme.maxPct}%)
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-300 leading-relaxed mb-4">{spec.circularGuidance}</p>

          <div className="bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>Official Marks Card Check:</strong> Universities revise conversion ordinances
            between admission cohorts. Always match your batch regulation printed on the back of your
            consolidated marksheet or registrar circular before entering percentages on GATE, UPSC,
            CAT, or campus placement portals.
          </div>
        </section>

        {/* SSR Quick Conversion Table */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            {spec.shortName} Quick CGPA to Percentage Chart
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Pre-calculated equivalents for popular {spec.shortName} CGPA scores using{" "}
            <code className="text-yellow-300">{scheme.formulaLabel}</code>. Indicative class bands
            follow general 75% / 60% / 50% academic cutoffs—verify university-specific distinction
            rules on your transcript.
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label={`${spec.shortName} CGPA to percentage quick conversion table`}
            className="overflow-x-auto border border-gray-800 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                {spec.shortName} CGPA to percentage conversion reference chart using{" "}
                {scheme.formulaLabel}
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    CGPA (10-Pt)
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Percentage (%)
                  </th>
                  <th scope="col" className="p-3.5">
                    Indicative Classification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                {spec.sampleCgpas.map((cgpa) => {
                  const res = convertCgpaToPercentage(cgpa, spec.schemeId);
                  return (
                    <tr key={cgpa} className="hover:bg-gray-900/60 transition-colors">
                      <th
                        scope="row"
                        className="p-3.5 font-mono font-semibold text-white whitespace-nowrap"
                      >
                        {cgpa.toFixed(2)} CGPA
                      </th>
                      <td className="p-3.5 text-right font-mono tabular-nums text-blue-400 font-semibold whitespace-nowrap">
                        {res.valid ? `${res.percentage.toFixed(2)}%` : "—"}
                      </td>
                      <td className="p-3.5 text-gray-300">
                        {res.valid ? getIndicativeClassBand(res.percentage) : res.error}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Formula & Methodology Verification */}
        <FormulaVerificationNote
          formulaSummary={`${spec.shortName} rule: ${scheme.formulaLabel} (Inverse: ${scheme.inverseFormulaLabel}). ${spec.officialRuleSummary}.`}
          sourceNote={`${scheme.note} Calculations run locally in your browser with outputs clamped between 0% and 100%.`}
        />

        {/* FAQs */}
        <FaqSection items={spec.faqs} />

        {/* Sibling Universities & Cross Links */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-2">
            Other Indian University CGPA Converters &amp; Guides
          </h2>
          <p className="text-xs text-gray-400 mb-5">
            Compare conversion rules across CBSE and major Indian state universities, or switch to
            exam eligibility and full formula tools.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {siblingUniversities.map((sibling) => {
              const sibScheme = CGPA_SCHEMES[sibling.schemeId];
              const sample = convertCgpaToPercentage(8.0, sibling.schemeId);
              return (
                <Link
                  key={sibling.slug}
                  href={`/tools/cgpa-to-percentage/${sibling.slug}`}
                  className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1">
                    {sibling.badge}
                  </div>
                  <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {sibling.title}
                  </div>
                  <div className="text-xs text-gray-400 font-mono mt-1.5">
                    {sibScheme.formulaLabel} · 8.0 ={" "}
                    {sample.valid ? `${sample.percentage.toFixed(2)}%` : "—"}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="pt-5 border-t border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href="/tools/cgpa-to-percentage"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🎓</span> All-University CGPA Tool
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Compare all 7 Indian boards, marks percentage, and reverse lookup in one place.
              </div>
            </Link>
            <Link
              href="/guides/cgpa-to-percentage-india-vtu-jntu-cbse"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📖</span> Indian CGPA Formulas Guide
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Detailed circular breakdown for CBSE, VTU CBCS/2021, JNTU, Mumbai Univ, and SPPU.
              </div>
            </Link>
            <Link
              href="/tools/age-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📅</span> Age &amp; Exam Cut-Off Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Check exact age on UPSC, SSC, IBPS, and RRB cut-off dates with leap-year accuracy.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
