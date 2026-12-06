import Link from "next/link";
import LandAreaConverter from "@/components/LandAreaConverter";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import { LAND_UNITS, convertLandArea } from "@/lib/calculators";
import { formatAdaptiveIn } from "@/lib/format";
import { REGIONAL_LAND_PAGES } from "@/lib/landPairs";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Land Area Converter India – Guntha, Cent, Bigha",
  description:
    "Convert Indian land units: Sq Ft, Gaj, Guntha, Cent, Acre, Hectare, Ground, Ankanam, Kanal, Marla & Bigha with charts and examples.",
  path: "/tools/land-area-converter",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Indian Land Area Converter",
  url: "https://toolhub.org.in/tools/land-area-converter",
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
    "@id": "https://toolhub.org.in/#organization",
  },
  description:
    "Free browser-based Indian land measurement converter supporting Square Feet, Square Meters, Gaj, Guntha, Cent, Dismil, Acre, Hectare, Ground, Ankanam, Kanal, Marla, Katha, and Bigha.",
};

const FAQS: FaqEntry[] = [
  {
    question: "How many square feet is 1 Guntha?",
    answerText:
      "1 Guntha equals exactly 1,089 square feet (33 ft × 33 ft), or 121 square yards (Gaj). There are 40 Gunthas in 1 Acre (40 × 1,089 = 43,560 sq ft). It is widely used in Maharashtra, Karnataka, Gujarat, and Telangana.",
  },
  {
    question: "How many square feet is 1 Cent or Dismil?",
    answerText:
      "1 Cent (also called a Dismil or Decimal in East India) equals 1/100th of an Acre, which is 435.6 square feet (approximately 40.47 square meters). Exactly 100 Cents equal 1 Acre across Kerala, Tamil Nadu, Andhra Pradesh, and Karnataka.",
  },
  {
    question: "How many square feet is 1 Acre, and how does it compare to 1 Hectare?",
    answerText:
      "1 Acre equals 43,560 square feet, 4,840 square yards (Gaj), 40 Gunthas, 100 Cents, or roughly 4,046.86 square meters (0.4047 Hectare). 1 Hectare equals exactly 10,000 square meters, which is approximately 2.471 Acres or 1,07,639.10 square feet.",
  },
  {
    question: "Why does 1 Bigha vary across Indian states?",
    answerText:
      "Unlike standardized units such as Acre and Hectare, Bigha is a traditional measurement defined regionally. For example, a Pucca Bigha in parts of Uttar Pradesh, Rajasthan, and Bihar is 27,225 sq ft (3,025 sq yd), whereas in West Bengal and Assam 1 Bigha equals 14,400 sq ft (20 Kathas), and a Gujarat Vigha is commonly 17,424 sq ft (16 Gunthas). Read our Indian Land Units Guide for state-wise comparisons.",
    answerNode: (
      <>
        Unlike standardized units such as Acre and Hectare, Bigha is a traditional measurement
        defined regionally. For example, a Pucca Bigha in parts of Uttar Pradesh, Rajasthan, and
        Bihar is 27,225 sq ft (3,025 sq yd), whereas in West Bengal and Assam 1 Bigha equals 14,400
        sq ft (20 Kathas), and a Gujarat Vigha is commonly 17,424 sq ft (16 Gunthas). Read our{" "}
        <Link
          href="/guides/land-area-units-india-bigha-guntha-cent"
          className="text-blue-400 hover:underline"
        >
          Indian Land Units Guide
        </Link>{" "}
        for state-wise comparisons.
      </>
    ),
  },
  {
    question: "How many square feet is 1 Ground in Tamil Nadu, and what is 1 Ankanam?",
    answerText:
      "1 Ground equals 2,400 square feet (typically a 40 ft × 60 ft residential plot in Chennai), which is approximately 5.51 Cents or 222.97 square meters. 1 Ankanam in Andhra Pradesh and Telangana regions is commonly standardized at 72 square feet (approx. 6.69 square meters), though certain localities historically use 36 sq ft.",
  },
  {
    question: "How much is 1 Gaj in square feet, and what are Kanal and Marla?",
    answerText:
      "1 Gaj equals 1 Square Yard, which is exactly 9 square feet (3 ft × 3 ft) and is standard across Delhi NCR, Haryana, Punjab, and Uttar Pradesh. Under the standardized Punjab and Haryana revenue scale, 1 Marla equals 272.25 square feet (30.25 Gaj) and 1 Kanal equals 20 Marlas, or 5,445 square feet (one-eighth of an Acre).",
  },
  {
    question: "How do I read Hectare and Are values on a 7/12 (Satbara) extract?",
    answerText:
      "Maharashtra and Gujarat 7/12 (Satbara) land extracts record parcel sizes in Hectares (Ha) and Ares (R), written as Ha.R (for example, 0.40 Ha or 40 Ares). Because 1 Hectare equals 100 Ares (10,000 sq m) and 1 Are equals 100 square meters (approx. 1,076.39 sq ft or 0.988 Guntha), you can enter the Hectare value directly in this converter to see equivalent Gunthas, Acres, and Square Feet.",
  },
];

export default function LandAreaConverterPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Land Area Converter", href: "/tools/land-area-converter" },
          ]}
        />

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Indian Land Area Converter
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Convert Indian property and agricultural land units instantly—including{" "}
            <strong>
              Square Feet, Square Yards (Gaj), Square Meters, Guntha, Cent / Dismil, Acre, Hectare,
              Ground, Ankanam, Kanal, Marla, Katha, and regional Bigha
            </strong>
            .
          </p>
        </header>

        {/* Interactive Converter */}
        <LandAreaConverter />

        {/* 4-Step How to Use Guide */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            How to Use the Indian Land Area Converter
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Step 1
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-1">
                Enter Your Area Number
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Type a whole number or decimal area from your sale deed, property brochure, or 7/12
                extract (such as <code className="text-gray-200">2400</code> or{" "}
                <code className="text-gray-200">0.25</code>), or tap a Quick Example preset.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Step 2
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-1">
                Pick the Source Measurement Unit
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Select the unit matching your input—such as Square Feet, Gaj, Guntha, Cent, Acre,
                Hectare, Ground, Ankanam, Kanal, Marla, or the applicable state Bigha standard.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Step 3
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-1">
                Compare All Unit Cards Instantly
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Every converted value updates in real time in the grid below. Your active input unit
                card stays highlighted in blue for fast side-by-side comparison.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Step 4
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-1">
                Cross-Check Local Revenue Standards
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Before registering a deed or calculating stamp duty, confirm whether your district
                uses a local Kuccha/Pucca Bigha or official RERA Square Meter / Hectare figures.
              </p>
            </div>
          </div>
        </section>

        {/* Reference Table */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Common Indian Land Unit Conversion Chart
          </h2>
          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Common Indian land unit conversion chart"
            className="overflow-x-auto border border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Equivalent area values in square feet and square meters for Indian land measurement units
              </caption>
              <thead className="bg-gray-950 text-gray-400 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5">Unit</th>
                  <th scope="col" className="p-3.5">Equivalent in Sq Ft</th>
                  <th scope="col" className="p-3.5">Equivalent in Sq Meters</th>
                  <th scope="col" className="p-3.5">Primary Regions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 font-mono">
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Acre</td>
                  <td className="p-3.5">43,560 sq ft</td>
                  <td className="p-3.5">4,046.86 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Pan-India</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Hectare</td>
                  <td className="p-3.5">1,07,639.10 sq ft</td>
                  <td className="p-3.5">10,000 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Revenue Records / 7-12 Extracts</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Guntha</td>
                  <td className="p-3.5">1,089 sq ft</td>
                  <td className="p-3.5">101.17 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">MH, KA, GJ, TS</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Cent / Dismil</td>
                  <td className="p-3.5">435.60 sq ft</td>
                  <td className="p-3.5">40.47 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">KL, TN, AP, KA, East India</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Ground</td>
                  <td className="p-3.5">2,400 sq ft</td>
                  <td className="p-3.5">222.97 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Tamil Nadu (Chennai)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Ankanam</td>
                  <td className="p-3.5">72 sq ft</td>
                  <td className="p-3.5">6.69 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">AP &amp; Telangana regions</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Square Yard (Gaj)</td>
                  <td className="p-3.5">9 sq ft</td>
                  <td className="p-3.5">0.8361 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Delhi NCR, Punjab, Haryana, UP</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Kanal</td>
                  <td className="p-3.5">5,445 sq ft</td>
                  <td className="p-3.5">505.86 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Punjab, Haryana, HP, J&amp;K</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Marla</td>
                  <td className="p-3.5">272.25 sq ft</td>
                  <td className="p-3.5">25.29 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Punjab, Haryana, HP, J&amp;K</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Pucca Bigha</td>
                  <td className="p-3.5">27,225 sq ft</td>
                  <td className="p-3.5">2,529.29 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">UP, Rajasthan, Bihar (Standard)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Vigha / Bigha (Gujarat)</td>
                  <td className="p-3.5">17,424 sq ft</td>
                  <td className="p-3.5">1,618.74 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Gujarat (16 Guntha)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Bigha (East India)</td>
                  <td className="p-3.5">14,400 sq ft</td>
                  <td className="p-3.5">1,337.80 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">West Bengal, Assam, Tripura</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Katha (WB / Assam)</td>
                  <td className="p-3.5">720 sq ft</td>
                  <td className="p-3.5">66.89 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">West Bengal, Assam (1/20 Bigha)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Worked Indian Property Examples */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            4 Worked Indian Property Conversion Examples
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Maharashtra (Pune / Nashik)
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-2">
                Guntha &amp; 7/12 Extract Plot
              </h3>
              <ul className="text-xs text-gray-400 space-y-1.5">
                <li>
                  • <strong className="text-gray-200">5 Guntha NA Plot:</strong>{" "}
                  <span className="font-mono text-white">5 × 1,089 = 5,445 sq ft</span> (605 Gaj /
                  0.125 Acre).
                </li>
                <li>
                  • <strong className="text-gray-200">7/12 Extract (0.25 Hectare):</strong>{" "}
                  <span className="font-mono text-white">0.25 Ha = 2,500 sq m ≈ 26,909.78 sq ft</span>{" "}
                  (approx. 24.71 Gunthas).
                </li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Tamil Nadu (Chennai)
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-2">
                40×60 ft Residential Ground Plot
              </h3>
              <ul className="text-xs text-gray-400 space-y-1.5">
                <li>
                  • <strong className="text-gray-200">Standard 40 ft × 60 ft Plot:</strong>{" "}
                  <span className="font-mono text-white">2,400 sq ft = 1 Ground</span> (222.97 sq m).
                </li>
                <li>
                  • <strong className="text-gray-200">Equivalent in Cents:</strong>{" "}
                  <span className="font-mono text-white">2,400 ÷ 435.6 = 5.51 Cents</span> (or 3,600
                  sq ft = 1.5 Grounds).
                </li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-400">
                North vs. East India
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-2">
                UP Pucca Bigha vs. West Bengal Bigha
              </h3>
              <ul className="text-xs text-gray-400 space-y-1.5">
                <li>
                  • <strong className="text-gray-200">1 UP / Rajasthan Pucca Bigha:</strong>{" "}
                  <span className="font-mono text-white">27,225 sq ft</span> (3,025 Gaj = 0.625 Acre).
                </li>
                <li>
                  • <strong className="text-gray-200">1 West Bengal / Assam Bigha:</strong>{" "}
                  <span className="font-mono text-white">14,400 sq ft</span> (20 Kathas ≈ 0.3306 Acre).
                </li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                Kerala &amp; Coastal South India
              </span>
              <h3 className="text-sm font-semibold text-white mt-1 mb-2">
                Converting Cents to Square Feet
              </h3>
              <ul className="text-xs text-gray-400 space-y-1.5">
                <li>
                  • <strong className="text-gray-200">10 Cent House Plot:</strong>{" "}
                  <span className="font-mono text-white">10 × 435.6 = 4,356 sq ft</span> (404.69 sq m).
                </li>
                <li>
                  • <strong className="text-gray-200">Share of 1 Acre:</strong>{" "}
                  <span className="font-mono text-white">0.10 Acre = 484 Gaj = 4.00 Gunthas</span>.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Regional Standards & Revenue Limitations Callout */}
        <section className="mt-8 bg-yellow-950/30 border border-yellow-800/50 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-yellow-200 mb-3 flex items-center gap-2">
            <span aria-hidden="true">⚠️</span> Regional Standards &amp; Revenue Limitations
          </h2>
          <div className="space-y-2 text-xs sm:text-sm text-yellow-100/90 leading-relaxed">
            <p>
              <strong>Standardized vs. Traditional Units:</strong> Metric units (Square Meters,
              Hectares) and fixed imperial conversions (Acre = 43,560 sq ft, Guntha = 1,089 sq ft,
              Cent = 435.6 sq ft, Gaj = 9 sq ft) remain uniform across India. However, traditional
              units such as <strong>Bigha, Katha, Biswa, and Ankanam</strong> differ across states
              and even districts (for example, Kuccha vs. Pucca Bigha in North India, or 36 vs. 72 sq
              ft Ankanam conventions in parts of Andhra Pradesh).
            </p>
            <p>
              <strong>Official Deed &amp; RERA Caution:</strong> Statutory land records—including
              Maharashtra/Gujarat 7/12 extracts (Hectares and Ares, where 1 Are = 100 sq m ≈
              1,076.39 sq ft) and RERA carpet-area agreements—rely on metric units. Always verify the
              exact conversion factor recognized by your local Tehsildar, Sub-Registrar office, or
              licensed surveyor before signing sale deeds or calculating stamp duty.
            </p>
          </div>
        </section>

        {/* Formula & Methodology Verification */}
        <FormulaVerificationNote
          formulaSummary="Derived from the exact International Foot (1 ft = 0.3048 m; 1 sq ft = 0.09290304 sq m). Fixed standards: 1 Acre = 43,560 sq ft = 40 Gunthas = 100 Cents = 4,840 Gaj; 1 Hectare = 10,000 sq m."
          sourceNote="Regional Bigha and Katha conversions follow common state survey benchmarks (UP/Raj Pucca Bigha = 27,225 sq ft; WB/Assam = 14,400 sq ft; Gujarat = 17,424 sq ft). Always cross-check against DILRMP / state revenue records."
        />

        {/* FAQs */}
        <FaqSection items={FAQS} />

        {/* Browse Regional State Converters */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Browse Regional State Converters
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-5">
            Open a dedicated state-level converter pre-configured with local units, 1–100 conversion charts, and revenue record notes:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {REGIONAL_LAND_PAGES.map((spec) => {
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

        {/* Related Tools & Guides Navigation */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-4">Related Property &amp; Finance Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/guides/land-area-units-india-bigha-guntha-cent"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📖</span> Indian Land Measurement Units Guide
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Deep dive into state-wise Bigha, Guntha, Cent, Ground, Ankanam, Kanal, and revenue-record caveats.
              </p>
            </Link>
            <Link
              href="/tools/loan-emi-calculator"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🏦</span> Home &amp; Plot Loan EMI Calculator
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Calculate monthly EMIs, total interest payable, and year-by-year repayment schedules in ₹.
              </p>
            </Link>
            <Link
              href="/tools/gst-calculator"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🧾</span> GST Calculator (India)
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Compute CGST + SGST or IGST on construction services, brokerage, and invoices.
              </p>
            </Link>
            <Link
              href="/tools/fuel-cost-calculator"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">⛽</span> Fuel Cost &amp; Mileage Calculator
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Budget road trip and site-visit fuel expenses across Petrol, Diesel, CNG, and EVs.
              </p>
            </Link>
          </div>
          <div className="mt-5 pt-4 border-t border-gray-800 flex justify-end">
            <Link
              href="/tools"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              Browse All Tools →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
