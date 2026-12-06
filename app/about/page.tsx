import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About – Our Purpose and Mission",
  description:
    "Learn about ToolHub, an independent collection of free client-side Indian calculators, unit converters, and guides built by Mokshith Naik.",
  path: "/about",
  ogTitle: "About ToolHub – Mission and Background",
  ogDescription:
    "Learn why ToolHub was created: fast, browser-based utilities with zero registration, zero app downloads, and client-side processing.",
});

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about`,
      url: `${SITE_URL}/about`,
      name: "About ToolHub",
      description:
        "Mission, methodology, and creator background for ToolHub (toolhub.org.in).",
      inLanguage: "en-IN",
      about: { "@id": `${SITE_URL}/#organization` },
      mainEntity: { "@id": `${SITE_URL}/about#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/about#person`,
      name: "Mokshith Naik",
      jobTitle: "Software Developer & Computer Science Student",
      url: `${SITE_URL}/about`,
      email: "mailto:mokshithnaik67@gmail.com",
      nationality: "India",
      sameAs: [SITE_URL],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutSchema} />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "About" }]}
        />

        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          About ToolHub
        </h1>

        <div className="space-y-8 text-gray-300 leading-relaxed text-base">
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              What is ToolHub?
            </h2>
            <p>
              <strong className="text-white">ToolHub</strong> is an independent
              online platform dedicated to providing lightweight, accurate, and
              completely free web utilities. We build tools that help users
              perform quick calculations, unit conversions, academic checks, and
              text analysis directly in the browser without installing
              applications or registering accounts.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              Why We Built It
            </h2>
            <p className="mb-4">
              Many basic everyday utilities—such as regional Indian land unit
              converters, GST or loan EMI calculators, university CGPA and exam
              age cutoff checks, or fuel expense planners—frequently require
              cluttered mobile apps, sign-in walls, or slow multi-page forms.
            </p>
            <p>
              ToolHub offers a clean, direct alternative: fast-loading,
              browser-based utilities designed to run instantly on any phone or
              desktop with zero friction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              Live Utilities on ToolHub
            </h2>
            <p className="mb-3">
              Every tool listed below is live and runs directly in your browser:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-400">
              <li>
                <strong className="text-gray-200">
                  Fuel &amp; Commute Economics:
                </strong>{" "}
                Our{" "}
                <Link
                  href="/tools/fuel-cost-calculator"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Fuel Cost &amp; Mileage Calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/guides"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  practical driving guides
                </Link>{" "}
                to estimate trip budgets, running cost per km, and monthly
                commute expenses across Petrol, Diesel, CNG, and EVs.
              </li>
              <li>
                <strong className="text-gray-200">
                  Indian Land Area &amp; Regional Pages:
                </strong>{" "}
                Our{" "}
                <Link
                  href="/tools/land-area-converter"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Indian Land Area Converter
                </Link>{" "}
                and dedicated regional converter pages (covering state-specific{" "}
                <Link
                  href="/tools/land-area-converter/bigha-to-sq-ft-uttar-pradesh"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  UP Pucca Bigha
                </Link>
                , West Bengal Bigha, Gujarat Vigha, Maharashtra{" "}
                <Link
                  href="/tools/land-area-converter/guntha-to-sq-ft-maharashtra"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Guntha
                </Link>
                , South Indian Cent, Chennai Ground, AP Ankanam, Punjab
                Kanal/Marla, and North India Gaj) alongside Square Feet, Acre,
                and Hectare.
              </li>
              <li>
                <strong className="text-gray-200">
                  Finance &amp; Tax Calculators:
                </strong>{" "}
                Our{" "}
                <Link
                  href="/tools/gst-calculator"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  GST Calculator (India)
                </Link>{" "}
                for exclusive/inclusive CGST, SGST, and IGST splits, and our{" "}
                <Link
                  href="/tools/loan-emi-calculator"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Loan EMI Calculator (India)
                </Link>{" "}
                with year-by-year repayment schedules in ₹.
              </li>
              <li>
                <strong className="text-gray-200">
                  Education &amp; Exams Calculators:
                </strong>{" "}
                Our{" "}
                <Link
                  href="/tools/cgpa-to-percentage"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  CGPA to Percentage
                </Link>{" "}
                converter (supporting CBSE ×9.5, VTU, JNTU, Mumbai University,
                SPPU, and 10-point engineering scales plus marks percentage) and
                our{" "}
                <Link
                  href="/tools/age-calculator"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Age &amp; Exam Cutoff Calculator
                </Link>{" "}
                for exact years, months, and days eligibility checks on target
                government exam cut-off dates.
              </li>
              <li>
                <strong className="text-gray-200">
                  Writing &amp; Productivity:
                </strong>{" "}
                Our{" "}
                <Link
                  href="/tools/word-character-counter"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Word &amp; Character Counter
                </Link>{" "}
                for real-time word, character, sentence, reading time, and SEO
                length checks.
              </li>
              <li>
                <strong className="text-gray-200">
                  Travel &amp; Kinematics Tools:
                </strong>{" "}
                Our{" "}
                <Link
                  href="/tools/speed-converter"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Speed Unit Converter
                </Link>{" "}
                (km/h, mph, m/s, knots, ft/s, Mach) and{" "}
                <Link
                  href="/tools/speed-distance-time"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Speed, Distance &amp; Time Calculator
                </Link>
                .
              </li>
              <li>
                <strong className="text-gray-200">
                  Companion GPS Speedometer:
                </strong>{" "}
                Our companion web app, the{" "}
                <a
                  href="https://speedometer.toolhub.org.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Online GPS Speedometer
                </a>
                , which uses device GPS and browser location services to display
                live travel velocity in km/h or mph.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              Methodology &amp; Verification
            </h2>
            <p className="mb-3">
              Every calculator and reference table on ToolHub is built around
              explicit, auditable formulas so users can inspect the underlying
              math alongside their results:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-400">
              <li>
                <strong className="text-gray-200">
                  Standardized Unit Constants:
                </strong>{" "}
                Speed conversions follow international SI and aviation
                definitions (e.g., 1 mph = 1.609344 km/h, 1 knot = 1.852 km/h),
                while standardized land units follow exact survey definitions (1
                Acre = 43,560 sq ft, 1 Guntha = 1,089 sq ft, 1 Cent = 435.6 sq
                ft).
              </li>
              <li>
                <strong className="text-gray-200">
                  Regional Caveat Transparency:
                </strong>{" "}
                Where traditional land units such as Bigha, Katha, or Biswa
                differ across Indian states, our converter, regional land pages,
                and guides explicitly state the regional basis used and advise
                checking local revenue records before legal transactions.
              </li>
              <li>
                <strong className="text-gray-200">
                  Academic Grading &amp; Calendar Accuracy:
                </strong>{" "}
                Our CGPA converter implements documented board and university
                formulas while reminding students to confirm batch-specific
                ordinances, and our age calculator uses exact Gregorian calendar
                month lengths and leap-year rules while advising applicants to
                verify official exam cut-off gazettes.
              </li>
              <li>
                <strong className="text-gray-200">
                  Deterministic Finance &amp; Fuel Formulas:
                </strong>{" "}
                GST breakdowns, reducing-balance EMI amortization schedules, and
                fuel running-cost calculations execute deterministically in
                local JavaScript, with clear notices where live market rates
                (fuel pump prices, lender fees) vary.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              Our Core Principles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h3 className="font-semibold text-white mb-1.5">
                  Client-Side Computation
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Calculations run directly inside your browser using local
                  JavaScript. Your numerical inputs, dates, grades, text counts,
                  and travel parameters are processed on your device rather than
                  sent to ToolHub servers.
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h3 className="font-semibold text-white mb-1.5">
                  No Mandatory Accounts
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  You never need to log in, provide an email address, or create
                  a password to use any utility on ToolHub.
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h3 className="font-semibold text-white mb-1.5">
                  Transparent Disclosures
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  We clearly document how each tool works, display the
                  mathematical formulas used, and accurately explain our data
                  handling and third-party integration practices.
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h3 className="font-semibold text-white mb-1.5">
                  Free Accessibility
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  All tools are provided free of charge. ToolHub integrates
                  Google AdSense to help support ongoing hosting and
                  maintenance; active ad serving depends on AdSense publisher
                  settings.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              About the Creator
            </h2>
            <p>
              ToolHub is designed, developed, and maintained by{" "}
              <strong className="text-white">Mokshith Naik</strong>, a Computer
              Science student and software developer based in India. This
              project represents an ongoing effort to build genuinely useful,
              fast-loading web software following modern engineering and
              accessibility standards.
            </p>
            <p className="mt-3">
              If you have feedback, feature requests, or formula corrections,
              please reach out via our{" "}
              <Link
                href="/contact"
                className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Contact Page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
