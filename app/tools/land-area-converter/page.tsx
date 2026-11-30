import type { Metadata } from "next";
import Link from "next/link";
import LandAreaConverter from "@/components/LandAreaConverter";

export const metadata: Metadata = {
  title: "Land Area Converter India – Guntha, Cent, Bigha",
  description:
    "Convert Indian land area units instantly: Square Feet, Square Yards (Gaj), Guntha, Cent, Acre, Hectare, Ground, Ankanam, and Bigha with clear conversion formulas.",
  alternates: { canonical: "https://toolhub.org.in/tools/land-area-converter" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ToolHub",
    url: "https://toolhub.org.in/tools/land-area-converter",
    title: "Indian Land Area Converter – Guntha, Cent, Bigha, Acre | ToolHub",
    description:
      "Free Indian land measurement converter for Square Feet, Gaj, Guntha, Cent, Acre, Hectare, Ground, Ankanam, and Bigha.",
  },
  twitter: {
    card: "summary",
    title: "Indian Land Area Converter | ToolHub",
    description:
      "Convert Square Feet, Gaj, Guntha, Cent, Acre, Hectare, Ground, Ankanam, and Bigha instantly in your browser.",
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Indian Land Area Converter",
  url: "https://toolhub.org.in/tools/land-area-converter",
  applicationCategory: "UtilityApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  description:
    "Free browser-based Indian land measurement converter supporting Square Feet, Square Meters, Gaj, Guntha, Cent, Acre, Hectare, Ground, Ankanam, and Bigha.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many square feet is 1 Guntha?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1 Guntha equals exactly 1,089 square feet (33 feet × 33 feet), or 121 square yards (Gaj). There are 40 Gunthas in 1 Acre (40 × 1,089 = 43,560 sq ft).",
      },
    },
    {
      "@type": "Question",
      name: "How many square feet is 1 Cent?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1 Cent equals 1/100th of an Acre, which is 435.6 square feet (approximately 40.47 square meters). 100 Cents equal 1 Acre.",
      },
    },
    {
      "@type": "Question",
      name: "How many square feet is 1 Acre?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1 Acre equals 43,560 square feet, 4,840 square yards (Gaj), 40 Gunthas, 100 Cents, or approximately 4,046.86 square meters (0.4047 Hectare).",
      },
    },
    {
      "@type": "Question",
      name: "Why does 1 Bigha vary across Indian states?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Unlike standardized metric or imperial units such as Acre and Hectare, Bigha is a traditional measurement defined regionally. For example, a Pucca Bigha in parts of Uttar Pradesh, Rajasthan, and Bihar is 27,225 sq ft (3,025 sq yd), while in West Bengal and Assam 1 Bigha equals 14,400 sq ft (20 Kathas).",
      },
    },
    {
      "@type": "Question",
      name: "How many square feet is 1 Ground in Tamil Nadu?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1 Ground equals 2,400 square feet (commonly measured as a 40 ft × 60 ft plot), which is approximately 5.51 Cents or 222.97 square meters.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://toolhub.org.in/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tools",
      item: "https://toolhub.org.in/tools",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Indian Land Area Converter",
      item: "https://toolhub.org.in/tools/land-area-converter",
    },
  ],
};

export default function LandAreaConverterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-blue-400 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/tools" className="hover:text-blue-400 transition-colors">
                Tools
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-200 font-medium">Land Area Converter</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Indian Land Area Converter
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Convert Indian property and agricultural land units instantly—including{" "}
            <strong>Square Feet, Square Yards (Gaj), Guntha, Cent, Acre, Hectare, Ground, Ankanam, and Bigha</strong>.
          </p>
        </div>

        {/* Interactive Converter */}
        <LandAreaConverter />

        {/* Reference Table */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Common Indian Land Unit Conversion Chart
          </h2>
          <div className="overflow-x-auto border border-gray-800 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <thead className="bg-gray-950 text-gray-400 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th className="p-3.5">Unit</th>
                  <th className="p-3.5">Equivalent in Sq Ft</th>
                  <th className="p-3.5">Equivalent in Sq Meters</th>
                  <th className="p-3.5">Primary Regions</th>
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
                  <td className="p-3.5 font-sans text-gray-400">Revenue Records / Pan-India</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Guntha</td>
                  <td className="p-3.5">1,089 sq ft</td>
                  <td className="p-3.5">101.17 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">MH, KA, GJ, TS</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Cent</td>
                  <td className="p-3.5">435.60 sq ft</td>
                  <td className="p-3.5">40.47 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">KL, TN, AP, KA</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Ground</td>
                  <td className="p-3.5">2,400 sq ft</td>
                  <td className="p-3.5">222.97 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">Tamil Nadu</td>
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
                  <td className="p-3.5 font-sans text-gray-400">Delhi, NCR, Punjab, Haryana, UP</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Pucca Bigha</td>
                  <td className="p-3.5">27,225 sq ft</td>
                  <td className="p-3.5">2,529.29 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">UP, Rajasthan, Bihar (Standard)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">1 Bigha (East India)</td>
                  <td className="p-3.5">14,400 sq ft</td>
                  <td className="p-3.5">1,337.80 sq m</td>
                  <td className="p-3.5 font-sans text-gray-400">West Bengal, Assam, Tripura</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                How many square feet is 1 Guntha?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                1 Guntha equals exactly 1,089 square feet (33 ft × 33 ft), or 121 square yards (Gaj). There are 40
                Gunthas in 1 Acre (40 × 1,089 = 43,560 sq ft).
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                How many square feet is 1 Cent?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                1 Cent equals 1/100th of an Acre, which is 435.6 square feet (approx. 40.47 square meters). 100
                Cents equal 1 Acre.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                How many square feet is 1 Acre?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                1 Acre equals 43,560 square feet, 4,840 square yards (Gaj), 40 Gunthas, 100 Cents, or
                approximately 4,046.86 square meters (0.4047 Hectare).
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                Why does 1 Bigha vary across Indian states?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Unlike standardized units such as Acre and Hectare, Bigha is a traditional measurement defined
                regionally. For example, a Pucca Bigha in parts of Uttar Pradesh, Rajasthan, and Bihar is 27,225 sq
                ft (3,025 sq yd), whereas in West Bengal and Assam 1 Bigha equals 14,400 sq ft (20 Kathas).
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                How many square feet is 1 Ground in Tamil Nadu?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                1 Ground equals 2,400 square feet (typically a 40 ft × 60 ft residential plot), which is
                approximately 5.51 Cents or 222.97 square meters.
              </p>
            </div>
          </div>
        </section>

        {/* Cross Links */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white mb-1">Explore More ToolHub Utilities</h2>
            <p className="text-xs text-gray-400">
              Try our Fuel Cost Calculator, Speed Unit Converter, and Speed Distance Time Calculator.
            </p>
          </div>
          <Link
            href="/tools"
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
          >
            Browse All Tools →
          </Link>
        </section>
      </div>
    </>
  );
}
