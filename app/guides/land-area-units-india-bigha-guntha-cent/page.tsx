import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { LAND_UNITS, convertLandArea } from "@/lib/calculators";
import { LOGO_URL, SITE_URL } from "@/lib/catalog";
import { formatAdaptiveIn } from "@/lib/format";
import { getRegionalLandSpec, type RegionalLandSpec } from "@/lib/landPairs";
import { createPageMetadata } from "@/lib/metadata";

const FEATURED_REGIONAL_SLUGS = [
  "bigha-to-sq-ft-uttar-pradesh",
  "bigha-to-sq-ft-west-bengal",
  "guntha-to-sq-ft-maharashtra",
  "vigha-to-sq-ft-gujarat",
  "cent-to-sq-ft-kerala-tamil-nadu",
  "ground-to-sq-ft-tamil-nadu",
  "ankanam-to-sq-ft-andhra-pradesh",
  "kanal-to-marla-sq-ft-punjab-haryana",
];

const FEATURED_REGIONAL_SPECS = FEATURED_REGIONAL_SLUGS.map((slug) =>
  getRegionalLandSpec(slug)
).filter((spec): spec is RegionalLandSpec => Boolean(spec));

const PAGE_PATH = "/guides/land-area-units-india-bigha-guntha-cent";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const GUIDE_TITLE = "Indian Land Measurement Units: Bigha, Guntha, Cent, Ground & Acre Guide";

export const metadata = createPageMetadata({
  title: "Indian Land Units: Bigha, Guntha, Cent & Acre Guide",
  absoluteTitle: true,
  ogTitle: `${GUIDE_TITLE} | ToolHub`,
  description:
    "Understand standardized Acre, Guntha, Cent, and Ground units versus state-wise Bigha, Katha, and Biswa across India with worked 7/12 conversion examples.",
  path: PAGE_PATH,
  type: "article",
  publishedTime: "2026-12-06T00:00:00.000Z",
  modifiedTime: "2026-12-06T00:00:00.000Z",
  authors: ["Mokshith Naik"],
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: GUIDE_TITLE,
  description:
    "Factual guide explaining standardized Indian land units (Acre, Hectare, Square Feet, Square Meter, Guntha, Cent, Ground) versus regionally varying traditional units (Bigha, Katha, Biswa), with worked 7/12 extract and plot-dimension examples.",
  url: PAGE_URL,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": PAGE_URL,
  },
  inLanguage: "en-IN",
  image: [LOGO_URL],
  datePublished: "2026-12-06T00:00:00.000Z",
  dateModified: "2026-12-06T00:00:00.000Z",
  author: {
    "@type": "Person",
    name: "Mokshith Naik",
    url: `${SITE_URL}/about`,
  },
  publisher: {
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
  },
};

const faqs: FaqEntry[] = [
  {
    question: "Which Indian land units have a fixed, standardized definition?",
    answerText:
      "Square Meter, Hectare (10,000 sq m), Square Foot (0.09290304 sq m), Square Yard / Gaj (9 sq ft), Acre (43,560 sq ft), Guntha (1/40 Acre = 1,089 sq ft), Cent / Dismil (1/100 Acre = 435.6 sq ft), and Chennai Ground (2,400 sq ft) follow fixed, unambiguous mathematical definitions.",
  },
  {
    question: "Why is 1 Bigha not the same size across all Indian states?",
    answerText:
      "Bigha is a traditional pre-metric land unit whose historical chain length varied across regions, districts, and Pucca versus Kachcha survey systems. Because there is no single pan-India Bigha size, state revenue records under DILRMP rely on Hectares, Ares, or Square Meters alongside local customary labels.",
  },
  {
    question: "Is 0.40 Hectare (40 Are) on a 7/12 extract equal to 1 full Acre or 40 Gunthas?",
    answerText:
      "Not quite. 0.40 Hectare equals 4,000 square meters (approx. 43,055.64 sq ft), which converts to 39.54 Gunthas or 0.9884 Acres. A full Acre is 4,046.86 square meters (43,560 sq ft, or exactly 40 Gunthas)—about 504 sq ft larger than 40 Ares.",
  },
  {
    question: "How does RERA require apartment and plot areas to be quoted?",
    answerText:
      "Under the Real Estate (Regulation and Development) Act, 2016 (RERA), 'carpet area' is legally defined as the net usable floor area of an apartment (excluding external walls, service shafts, balconies/verandahs, and open terraces, while including internal partition walls), and agreements normally express official measurements in square meters or square feet.",
  },
  {
    question: "What is the relationship between Cent, Dismil, and Acre?",
    answerText:
      "Both Cent (widely used in Kerala, Tamil Nadu, Andhra Pradesh, and coastal Karnataka) and Dismil / Decimal (used in Bihar, Jharkhand, West Bengal, and Odisha) represent 1/100th of an Acre—exactly 435.6 square feet or about 40.47 square meters.",
  },
  {
    question: "How should I verify land area before signing a sale deed?",
    answerText:
      "Always inspect the official Record of Rights (such as the 7/12 Satbara Utara, Khatauni, Patta, or RTC) for the statutory Hectare, Are, or Square Meter entry, compare it against physical boundary measurements, and verify any local Bigha/Katha conversion with the local Sub-Registrar or Tehsildar office.",
  },
];

export default function LandAreaUnitsIndiaGuidePage() {
  return (
    <>
      <JsonLd data={articleSchema} />

      <article className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
            { name: "Indian Land Measurement Units" },
          ]}
        />

        {/* Article Header */}
        <header className="mb-8">
          <div className="inline-block text-xs uppercase tracking-wider font-semibold text-blue-300 bg-blue-950/70 border border-blue-800/70 px-3 py-1 rounded-full mb-3">
            Property &amp; Land Reference Guide
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            {GUIDE_TITLE}
          </h1>

          {/* Author & Date Metadata Bar */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-400 pb-4 mb-5 border-b border-gray-800">
            <span>
              By{" "}
              <Link
                href="/about"
                className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Mokshith Naik
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Published &amp; Updated:{" "}
              <time dateTime="2026-12-06" className="text-gray-200 font-medium">
                December 6, 2026
              </time>
            </span>
            <span aria-hidden="true">·</span>
            <span>6 min read</span>
          </div>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            Indian property documents combine standardized metric units (Hectares, Ares, Square Meters),
            imperial survey measurements (Acres, Square Feet, Gunthas, Cents), and traditional regional
            terms (Bigha, Katha, Biswa, Ground, Kanal, Marla). Knowing which units are{" "}
            <strong className="text-white">mathematically fixed across India</strong> and which ones{" "}
            <strong className="text-white">change by district</strong> prevents costly valuation errors.
          </p>
        </header>

        {/* Table of Contents */}
        <nav
          aria-label="Table of contents"
          className="mb-10 bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6"
        >
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-3">
            In This Guide
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-blue-400">
            <li>
              <a
                href="#standardized-vs-regional"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                1. Standardized vs. Regionally Varying Units
              </a>
            </li>
            <li>
              <a
                href="#metric-imperial-chart"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                2. Fixed Standard Land Units Table
              </a>
            </li>
            <li>
              <a
                href="#regional-units"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                3. Guntha, Cent, Ground, Kanal &amp; Ankanam
              </a>
            </li>
            <li>
              <a
                href="#bigha-katha-biswa"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                4. Why Bigha, Katha &amp; Biswa Vary Locally
              </a>
            </li>
            <li>
              <a
                href="#worked-examples"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                5. Worked 7/12 Extract &amp; Plot Examples
              </a>
            </li>
            <li>
              <a
                href="#verification-checklist"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                6. Property Verification &amp; RERA/DILRMP Context
              </a>
            </li>
          </ol>
        </nav>

        {/* Top Interactive Calculator CTA Banner */}
        <section
          aria-label="Interactive Land Area Converter shortcut"
          className="bg-gradient-to-r from-blue-900/30 to-indigo-900/20 border border-blue-800/50 rounded-2xl p-5 mb-10 space-y-4"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-white font-semibold text-base mb-1">
                Calculate exact Bigha, Guntha, Cent &amp; Hectare equivalents now
              </h2>
              <p className="text-xs text-gray-300">
                Enter any area across all 15 standardized and regional Indian units, or launch a pre-filled state converter below.
              </p>
            </div>
            <Link
              href="/tools/land-area-converter"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Open Land Area Converter →
            </Link>
          </div>
          <div className="pt-3 border-t border-blue-800/40">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-300 mb-2">
              Top Regional State Land Converters
            </div>
            <div className="flex flex-wrap gap-2">
              {FEATURED_REGIONAL_SPECS.slice(0, 6).map((spec) => (
                <Link
                  key={spec.slug}
                  href={`/tools/land-area-converter/${spec.slug}`}
                  className="text-xs font-medium bg-gray-950/90 hover:bg-gray-900 border border-gray-800 hover:border-blue-500/60 text-gray-200 hover:text-white px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {spec.title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1 */}
        <section id="standardized-vs-regional" className="mb-10 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            1. Standardized Units vs. Regionally Varying Units
          </h2>
          <p>
            Before converting any number on a sale agreement, broker sheet, or revenue extract, separate the
            unit into one of two categories:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-green-400 mb-2">
                Fixed / Standardized Units
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-2">
                These units carry the exact same square-foot or square-meter value everywhere in India:
              </p>
              <ul className="list-disc list-inside text-xs sm:text-sm text-gray-400 space-y-1">
                <li>Square Meter (sq m), Are (100 sq m), Hectare (10,000 sq m)</li>
                <li>Square Foot (sq ft) and Square Yard / Gaj (9 sq ft)</li>
                <li>Acre (43,560 sq ft / 4,840 sq yd)</li>
                <li>Guntha (1/40 Acre = 1,089 sq ft)</li>
                <li>Cent / Dismil (1/100 Acre = 435.6 sq ft)</li>
                <li>Ground in Chennai / TN (2,400 sq ft)</li>
              </ul>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-yellow-300 mb-2">
                Regionally Varying Traditional Units
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-2">
                These historical agrarian units do <strong className="text-white">not</strong> have a single national value:
              </p>
              <ul className="list-disc list-inside text-xs sm:text-sm text-gray-400 space-y-1">
                <li>Bigha (differs across UP, Rajasthan, Bihar, WB, Assam, Gujarat)</li>
                <li>Katha and Biswa (subdivisions of a local Bigha)</li>
                <li>Local *Pucca* vs. *Kachcha* survey variants within districts</li>
                <li>Older urban colony Marla conventions (vs. 272.25 sq ft survey Marla)</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-950/30 border border-blue-800/50 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-white font-semibold text-base mb-1">
                Convert any Indian land unit instantly
              </h3>
              <p className="text-xs text-gray-300">
                Switch between Sq Ft, Gaj, Guntha, Cent, Acre, Hectare, Ground, Ankanam, and Bigha side by side.
              </p>
            </div>
            <Link
              href="/tools/land-area-converter"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Open Land Area Converter →
            </Link>
          </div>
        </section>

        {/* Section 2: Fixed Chart */}
        <section id="metric-imperial-chart" className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white">
            2. Fixed Standard Land Measurement Units Reference
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            India&apos;s official revenue digitization (under DILRMP) and RERA property disclosures rely on SI
            metric units (<code className="text-blue-400">1 sq ft = 0.09290304 sq m</code> exact international definition).
          </p>
          <p className="text-xs text-gray-400 sm:hidden">
            Scroll horizontally to view all unit columns →
          </p>

          <div className="overflow-x-auto border border-gray-800 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Fixed Indian land measurement units with exact equivalents in Square Feet, Square Meters, and Acres
              </caption>
              <thead className="bg-gray-900 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">Unit</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Square Feet</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Square Meters</th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">Definition / Common Regions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950 font-mono tabular-nums">
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Square Yard (Gaj)</th>
                  <td className="p-3.5 text-right whitespace-nowrap">9.00 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">0.84 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">3 ft × 3 ft; Delhi NCR, Punjab, Haryana, UP</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Ankanam</th>
                  <td className="p-3.5 text-right whitespace-nowrap">72.00 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">6.69 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Common AP &amp; Telangana plot unit (8 ft × 9 ft)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Marla (Survey Std.)</th>
                  <td className="p-3.5 text-right whitespace-nowrap">272.25 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">25.29 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">1/160 Acre (30.25 sq yd); Punjab, Haryana, HP, J&amp;K</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Cent / Dismil</th>
                  <td className="p-3.5 text-right whitespace-nowrap">435.60 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">40.47 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">1/100 Acre; Kerala, TN, AP, KA, Bihar, WB</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Guntha / Gunta</th>
                  <td className="p-3.5 text-right whitespace-nowrap">1,089.00 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">101.17 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">1/40 Acre (33 ft × 33 ft); MH, KA, GJ, TS</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Ground</th>
                  <td className="p-3.5 text-right whitespace-nowrap">2,400.00 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">222.97 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Typically 40 ft × 60 ft; Chennai &amp; Tamil Nadu</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Kanal (Survey Std.)</th>
                  <td className="p-3.5 text-right whitespace-nowrap">5,445.00 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">505.86 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">20 Marlas (1/8 Acre); North India</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Acre</th>
                  <td className="p-3.5 text-right whitespace-nowrap">43,560.00 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">4,046.86 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">40 Gunthas = 100 Cents = 4,840 sq yd</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">1 Hectare (100 Are)</th>
                  <td className="p-3.5 text-right whitespace-nowrap">1,07,639.10 sq ft</td>
                  <td className="p-3.5 text-right whitespace-nowrap">10,000.00 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">≈ 2.47105 Acres; official revenue records</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: Regional Explanations */}
        <section id="regional-units" className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white">
            3. Understanding Guntha, Cent, Ground, Kanal &amp; Ankanam
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                Guntha / Gunta (West &amp; Deccan India)
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Widely used across Maharashtra, Karnataka, Gujarat, and Telangana for both agricultural land and
                non-agricultural (NA) plots. Derived from a 33 ft × 33 ft square chain,{" "}
                <strong className="text-gray-200">1 Guntha = 1,089 sq ft = 121 Gaj</strong>, and{" "}
                <strong className="text-gray-200">40 Gunthas = 1 Acre</strong>. Note that 1 Guntha (101.17 sq m) is
                slightly larger than 1 metric Are (100 sq m). Try the{" "}
                <Link
                  href="/tools/land-area-converter/guntha-to-sq-ft-maharashtra"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Guntha to Sq Ft Converter
                </Link>
                .
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                Cent &amp; Dismil (South &amp; East India)
              </h3>
              <p className="text-gray-400 leading-relaxed">
                In Kerala, Tamil Nadu, Andhra Pradesh, and coastal Karnataka, land is measured in{" "}
                <strong className="text-gray-200">Cents</strong>. In Bihar, Jharkhand, Odisha, and West Bengal,
                the identical fraction is called a <strong className="text-gray-200">Dismil</strong> (decimal).
                Both equal <strong className="text-gray-200">1/100th of an Acre = 435.6 sq ft</strong>. Open the{" "}
                <Link
                  href="/tools/land-area-converter/cent-to-sq-ft-kerala-tamil-nadu"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Cent to Sq Ft Converter
                </Link>
                .
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                Ground (Tamil Nadu Urban Plots)
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Commonly cited in Chennai and surrounding Tamil Nadu residential layouts,{" "}
                <strong className="text-gray-200">1 Ground equals 2,400 sq ft</strong> (most often a 40 ft × 60 ft
                parcel), equivalent to roughly <strong className="text-gray-200">5.51 Cents</strong> or{" "}
                <strong className="text-gray-200">222.97 sq m</strong>. Use our{" "}
                <Link
                  href="/tools/land-area-converter/ground-to-sq-ft-tamil-nadu"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Ground to Sq Ft Converter
                </Link>
                .
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                Kanal, Marla &amp; Ankanam
              </h3>
              <p className="text-gray-400 leading-relaxed">
                In revenue surveys across Punjab, Haryana, Himachal Pradesh, and J&amp;K,{" "}
                <strong className="text-gray-200">1 Kanal = 20 Marlas = 5,445 sq ft</strong> (with 1 survey Marla =
                272.25 sq ft, though older urban layouts occasionally quote 225 or 250 sq ft Marlas—always verify deed text).
                In parts of Andhra Pradesh &amp; Telangana, <strong className="text-gray-200">1 Ankanam</strong> is
                commonly taken as 72 sq ft. Compare directly with our{" "}
                <Link
                  href="/tools/land-area-converter/kanal-to-marla-sq-ft-punjab-haryana"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Kanal &amp; Marla Converter
                </Link>{" "}
                and{" "}
                <Link
                  href="/tools/land-area-converter/ankanam-to-sq-ft-andhra-pradesh"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Ankanam to Sq Ft Converter
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Bigha, Katha & Biswa */}
        <section id="bigha-katha-biswa" className="mb-10 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            4. Why Bigha, Katha &amp; Biswa Differ Across India
          </h2>
          <p>
            Unlike Acres or Hectares, a <strong className="text-white">Bigha</strong> has no universal statutory size.
            Historically, 1 Bigha was defined as one square *jarib* (measuring chain), and different regional land
            settlements adopted different *jarib* lengths—creating both <strong className="text-white">Pucca Bigha</strong>{" "}
            and smaller <strong className="text-white">Kachcha Bigha</strong> units even within the same state.
          </p>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
            <h3 className="text-base font-semibold text-white">
              Common Benchmark Conventions (Not Uniform State Gazette Mandates)
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              <li>
                <strong className="text-white">Pucca Bigha Benchmark (parts of UP, Rajasthan, Bihar):</strong>{" "}
                <span className="font-mono tabular-nums text-blue-300">27,225 sq ft</span> (3,025 sq yd / 55 yd × 55 yd,
                or 5/8 of an Acre). Divided into 20 Biswas (<span className="font-mono tabular-nums">1 Biswa = 1,361.25 sq ft</span>).
                Note that Kachcha Bigha and specific Bihar/UP district surveys vary considerably.{" "}
                <Link
                  href="/tools/land-area-converter/bigha-to-sq-ft-uttar-pradesh"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Open UP Bigha to Sq Ft Converter →
                </Link>
              </li>
              <li>
                <strong className="text-white">East India Benchmark (West Bengal, Assam, Tripura):</strong>{" "}
                <span className="font-mono tabular-nums text-blue-300">14,400 sq ft</span> (1,600 sq yd / ~0.3306 Acre).
                Divided into 20 Kathas (<span className="font-mono tabular-nums">1 Katha = 720 sq ft</span>).{" "}
                <Link
                  href="/tools/land-area-converter/bigha-to-sq-ft-west-bengal"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Open West Bengal Bigha to Sq Ft Converter →
                </Link>
              </li>
              <li>
                <strong className="text-white">Gujarat Vigha Benchmark:</strong> Commonly{" "}
                <span className="font-mono tabular-nums text-blue-300">17,424 sq ft</span> (16 Gunthas = 1,936 sq yd),
                though Saurashtra and local taluka customs can use different Vigha multiples.{" "}
                <Link
                  href="/tools/land-area-converter/vigha-to-sq-ft-gujarat"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Open Gujarat Vigha to Sq Ft Converter →
                </Link>
              </li>
            </ul>
            <p className="text-xs text-yellow-200 bg-yellow-950/30 border border-yellow-800/50 rounded-lg p-3 leading-relaxed">
              <strong>Important Caution:</strong> Never assume a Bigha, Katha, or Biswa conversion from a generic
              table when valuing or registering land. Always use the official metric area (Hectare / Are / Square Meter)
              from the revenue record or confirm the local conversion factor with your Sub-Registrar / Tehsildar office.
            </p>
          </div>
        </section>

        {/* Section 5: Worked Examples */}
        <section id="worked-examples" className="mb-10 space-y-5">
          <h2 className="text-2xl font-bold text-white">
            5. Worked Examples: Reading a 7/12 Extract &amp; Measuring a Plot
          </h2>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-white mb-2">
              Worked Example 1: Converting a 7/12 Extract (0.40 Hectare / 40 Are) to Gunthas &amp; Sq Ft
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mb-3 leading-relaxed">
              Suppose a Maharashtra or Karnataka 7/12 extract lists a parcel as <strong className="text-white">0 Ha 40 Are</strong>{" "}
              (<code className="text-blue-400">0.40 Hectare</code>). Buyers frequently assume 40 Ares equals 1 full Acre
              (40 Gunthas), which is slightly off:
            </p>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 font-mono tabular-nums text-xs sm:text-sm text-gray-300 space-y-1.5">
              <div>Step 1 (Metric): 0.40 Hectare × 10,000 = <strong className="text-white">4,000.00 sq m</strong></div>
              <div>Step 2 (Sq Ft): 4,000 ÷ 0.09290304 = <strong className="text-white">43,055.64 sq ft</strong></div>
              <div>Step 3 (Gunthas): 43,055.64 ÷ 1,089 = <strong className="text-blue-400">39.54 Gunthas</strong></div>
              <div>Step 4 (Acres): 43,055.64 ÷ 43,560 = <strong className="text-green-400">0.9884 Acres</strong> (~504 sq ft shy of 1 Acre)</div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-white mb-2">
              Worked Example 2: Plot Dimensions (40 ft × 60 ft) to Ground, Cent, Guntha &amp; Sq Meters
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mb-3 leading-relaxed">
              Suppose a residential plot measures <strong className="text-white">40 feet wide by 60 feet deep</strong>:
            </p>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 font-mono tabular-nums text-xs sm:text-sm text-gray-300 space-y-1.5">
              <div>Step 1 (Total Sq Ft): 40 ft × 60 ft = <strong className="text-white">2,400.00 sq ft</strong></div>
              <div>Step 2 (Square Yards / Gaj): 2,400 ÷ 9 = <strong className="text-white">266.67 sq yd (Gaj)</strong></div>
              <div>Step 3 (RERA Square Meters): 2,400 × 0.09290304 = <strong className="text-white">222.97 sq m</strong></div>
              <div>Step 4 (Tamil Nadu Ground): 2,400 ÷ 2,400 = <strong className="text-blue-400">1.00 Ground</strong></div>
              <div>Step 5 (Cents): 2,400 ÷ 435.6 = <strong className="text-green-400">5.51 Cents</strong></div>
              <div>Step 6 (Gunthas): 2,400 ÷ 1,089 = <strong className="text-yellow-300">2.20 Gunthas</strong></div>
            </div>
          </div>
        </section>

        {/* Section 6: Verification & Official Context */}
        <section id="verification-checklist" className="mb-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-white">
            6. DILRMP Revenue Records &amp; RERA Verification Checklist
          </h2>
          <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
            <li>
              <strong className="text-white">Rely on Statutory Metric Units:</strong> Under the Digital India Land
              Records Modernization Programme (DILRMP), state portals publish official parcel extents in Hectares,
              Ares, or Square Meters alongside regional names.
            </li>
            <li>
              <strong className="text-white">Check RERA Carpet Area vs. Super Built-Up Area:</strong> For apartments
              covered under the Real Estate (Regulation and Development) Act, 2016 (RERA), always verify the legally
              mandated net usable <strong className="text-white">Carpet Area</strong> (in sq m / sq ft) rather than
              informal &quot;super built-up&quot; quotes.
            </li>
            <li>
              <strong className="text-white">Cross-Verify Before Stamp Duty or Loan Sanction:</strong> Stamp duty
              ready-reckoner rates and bank land-loan LTV appraisals follow the registered Sub-Registrar area. You can
              project your property or home loan repayment directly with our{" "}
              <Link
                href="/tools/loan-emi-calculator"
                className="text-blue-400 hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
              >
                Indian Loan EMI Calculator
              </Link>
              .
            </li>
          </ul>
        </section>

        <div id="faqs">
          <FaqSection items={faqs} />
        </div>

        {/* Dedicated State & Regional Land Converters */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Dedicated State &amp; Regional Land Converters
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-5">
            Jump straight to a pre-configured calculator with 1–100 unit conversion tables and revenue record notes for your state:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FEATURED_REGIONAL_SPECS.map((spec) => {
              const oneUnit = convertLandArea(1, spec.fromUnit);
              const fromDef = LAND_UNITS[spec.fromUnit];
              const toDef = LAND_UNITS[spec.toUnit];
              return (
                <Link
                  key={spec.slug}
                  href={`/tools/land-area-converter/${spec.slug}`}
                  className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1">
                    {spec.badge}
                  </div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {spec.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-1.5">
                    1 {fromDef.shortLabel} ={" "}
                    {oneUnit.valid ? formatAdaptiveIn(oneUnit.results[spec.toUnit]) : "—"}{" "}
                    {toDef.shortLabel}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Direct CTAs */}
        <section className="mt-8 mb-10 bg-gradient-to-r from-blue-900/40 to-indigo-900/30 border border-blue-700/60 rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Convert Land Areas &amp; Plan Your Property Budget
          </h2>
          <p className="text-sm text-gray-300 max-w-2xl mx-auto mb-5 leading-relaxed">
            Use ToolHub&apos;s free browser calculators to convert regional Indian land units or estimate your
            monthly property loan EMI with zero signup.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/tools/land-area-converter"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Open Land Area Converter →
            </Link>
            <Link
              href="/tools/loan-emi-calculator"
              className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm border border-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Calculate Loan EMI →
            </Link>
          </div>
        </section>

        {/* Sources */}
        <section id="sources" className="border-t border-gray-800 pt-8 text-xs sm:text-sm text-gray-400 space-y-3">
          <h2 className="text-lg font-bold text-white">Official References &amp; Sources</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              <strong className="text-gray-200">Department of Land Resources (DoLR) / DILRMP:</strong> Ministry of
              Rural Development, Government of India — National portal for land records modernization and metric
              cadastre standards:{" "}
              <a
                href="https://dolr.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                https://dolr.gov.in/
              </a>
              .
            </li>
            <li>
              <strong className="text-gray-200">Ministry of Housing and Urban Affairs (MoHUA) – RERA Framework:</strong>{" "}
              Real Estate (Regulation and Development) Act, 2016 standardized carpet-area definitions and urban real
              estate disclosures:{" "}
              <a
                href="https://mohua.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                https://mohua.gov.in/
              </a>
              .
            </li>
          </ol>
        </section>
      </article>
    </>
  );
}
