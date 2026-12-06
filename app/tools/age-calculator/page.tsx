import Link from "next/link";
import AgeCalculator from "@/components/AgeCalculator";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Age Calculator – Exact Age & Exam Cut-Off",
  description:
    "Calculate exact chronological age in years, months & days on UPSC, SSC, IBPS, or custom cut-off dates with leap-year accuracy and birthday countdown.",
  path: "/tools/age-calculator",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Age & Exam Cutoff Date Calculator",
  url: `${SITE_URL}/tools/age-calculator`,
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
  description:
    "Free browser-based chronological age and Indian government exam cut-off calculator computing exact years, months, days, total weeks, hours, and birthday countdown with leap-year handling.",
};

const faqs: FaqEntry[] = [
  {
    question: "How does the calculator handle months with 28, 29, 30, or 31 days?",
    answerText:
      "When the target day of the month is smaller than your birth day, the chronological algorithm borrows days from the calendar month immediately preceding the target date (28 days in a regular February, 29 in a leap-year February, 30 for April/June/September/November, and 31 for 31-day months) before computing exact years, months, and days.",
  },
  {
    question: "How are February 29 leap-year birthdays calculated?",
    answerText:
      "Total elapsed days and hours count every leap day (Feb 29) that occurred between your Date of Birth and target date. On an exact leap-year anniversary (such as 29 Feb 2004 to 29 Feb 2024), your age is 20 Years, 0 Months, 0 Days and Next Birthday shows Today! In non-leap years, next birthday rolls forward to 1 March.",
  },
  {
    question: "Which cut-off dates do UPSC, SSC, IBPS, and State PSC exams typically use?",
    answerText:
      "Cut-off dates vary by recruitment cycle and notification: UPSC Civil Services (CSE) and several SSC notifications commonly evaluate age as on 1 August of the exam year, while many banking (IBPS/SBI), defence (NDA/CDS), and state PSC exams specify 1 January or 1 July. Use the quick presets or select the exact date printed in your exam notification.",
  },
  {
    question: "How should I read 'born not earlier than' and 'not later than' clauses in notifications?",
    answerText:
      "Indian recruitment notifications usually specify exact inclusive boundary dates—for example, 'must have attained 21 years and must not have attained 32 years on 01 August 2026' followed by explicit birth-date bounds. Check both your calculated age on the cut-off date and the exact inclusive birth-date window in the official PDF.",
  },
  {
    question: "What happens if the Date of Birth is after the selected cut-off date?",
    answerText:
      "The calculator validates chronological order strictly and displays an alert asking you to enter a Date of Birth on or before the target or exam cut-off date, preventing invalid negative ages.",
  },
  {
    question: "Is my Date of Birth stored or uploaded anywhere?",
    answerText:
      "No. Every calculation executes strictly inside your browser using UTC calendar arithmetic. Your birth date is never transmitted to any server or stored externally.",
  },
];

const EXAM_AGE_BENCHMARKS = [
  {
    exam: "UPSC CSE (Civil Services)",
    generalWindow: "21 – 32 years",
    obcUpper: "Up to 35 yrs (+3y)",
    scStUpper: "Up to 37 yrs (+5y)",
    pwbdUpper: "Up to 42 yrs (+10y Gen)",
    cutoffNote: "1 August of exam year",
  },
  {
    exam: "SSC CGL (Graduate Level)",
    generalWindow: "18 – 30 / 32 yrs (post-wise)",
    obcUpper: "+3 yrs (up to 30–35)",
    scStUpper: "+5 yrs (up to 32–37)",
    pwbdUpper: "+10 yrs Gen (+13 OBC / +15 SC-ST)",
    cutoffNote: "1 Aug or 1 Jan (per notice)",
  },
  {
    exam: "SSC CHSL (10+2 Level)",
    generalWindow: "18 – 27 years",
    obcUpper: "Up to 30 yrs (+3y)",
    scStUpper: "Up to 32 yrs (+5y)",
    pwbdUpper: "Up to 37 yrs (+10y Gen)",
    cutoffNote: "1 Aug or 1 Jan (per notice)",
  },
  {
    exam: "IBPS PO (Probationary Officer)",
    generalWindow: "20 – 30 years",
    obcUpper: "Up to 33 yrs (+3y)",
    scStUpper: "Up to 35 yrs (+5y)",
    pwbdUpper: "Up to 40 yrs (+10y)",
    cutoffNote: "1 August of recruitment year",
  },
  {
    exam: "RRB NTPC (Railways CEN)",
    generalWindow: "18 – 30 (12th) / 18 – 33 (Grad)",
    obcUpper: "33 / 36 yrs (+3y)",
    scStUpper: "35 / 38 yrs (+5y)",
    pwbdUpper: "40 / 43 yrs (+10y Gen)",
    cutoffNote: "1 July or 1 Jan (per CEN)",
  },
] as const;

export default function AgeCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Age Calculator" },
          ]}
        />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Age &amp; Exam Cut-Off Date Calculator
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Calculate your exact chronological age in{" "}
            <strong className="text-white">years, months, and days</strong> on today&apos;s date
            or any Indian competitive exam cut-off date (
            <strong className="text-white">UPSC, SSC, IBPS, State PSC</strong>) with leap-year
            precision and birthday countdown.
          </p>
        </header>

        <AgeCalculator />

        {/* 4-Step Exam Cut-Off Guide */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            How to Check UPSC, SSC, IBPS &amp; State PSC Exam Eligibility in 4 Steps
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 1 · Enter Date of Birth
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Select your Date of Birth exactly as recorded on your Class 10 / Matriculation
                certificate (supported range: 1900 to 2100).
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 2 · Pick Exam Cut-Off Date
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Tap a quick cut-off preset (<strong className="text-gray-200">1 Jan 2026</strong>,{" "}
                <strong className="text-gray-200">1 Jul 2026</strong>,{" "}
                <strong className="text-gray-200">1 Aug 2026 (UPSC/SSC)</strong>, or{" "}
                <strong className="text-gray-200">1 Jan 2027</strong>) or enter any custom date
                from your notification.
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 3 · Read Exact Years, Months &amp; Days
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Check whether your chronological age meets both the minimum (e.g. 18, 20, or 21
                years) and maximum age limit on that exact cut-off date.
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 4 · Confirm Notification Bounds &amp; Relaxations
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Compare against the official notification&apos;s inclusive birth-date window and
                any applicable OBC, SC/ST, PwBD, or Ex-Servicemen upper-age relaxation before
                applying.
              </p>
            </li>
          </ol>
        </section>

        {/* Indian Govt Exam Age Limit & Relaxation Reference Table */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Indian Government Exam Age Limit &amp; Relaxation Reference Table
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Indicative age windows for major central recruitment exams along with standard central
            government upper-age relaxations:{" "}
            <strong className="text-gray-200">OBC (NCL) +3 years</strong>,{" "}
            <strong className="text-gray-200">SC/ST +5 years</strong>, and{" "}
            <strong className="text-gray-200">PwBD +10 years</strong>.
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Indian government exam age limit and category relaxation reference table"
            className="overflow-x-auto border border-gray-800 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Indicative general age limits, OBC +3 year, SC/ST +5 year, and PwBD +10 year upper
                age relaxations for UPSC CSE, SSC CGL, SSC CHSL, IBPS PO, and RRB NTPC
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Examination
                  </th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    General / EWS
                  </th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    OBC (+3y)
                  </th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    SC / ST (+5y)
                  </th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    PwBD (+10y)
                  </th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Common Cut-Off
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                {EXAM_AGE_BENCHMARKS.map((row) => (
                  <tr key={row.exam} className="hover:bg-gray-900/60 transition-colors">
                    <th scope="row" className="p-3.5 font-semibold text-white whitespace-nowrap">
                      {row.exam}
                    </th>
                    <td className="p-3.5 font-mono text-blue-400 font-semibold whitespace-nowrap">
                      {row.generalWindow}
                    </td>
                    <td className="p-3.5 text-gray-200 whitespace-nowrap">{row.obcUpper}</td>
                    <td className="p-3.5 text-gray-200 whitespace-nowrap">{row.scStUpper}</td>
                    <td className="p-3.5 text-gray-300 whitespace-nowrap">{row.pwbdUpper}</td>
                    <td className="p-3.5 text-gray-400 whitespace-nowrap">{row.cutoffNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Note: Indicative summary only. Special posts (e.g., SSC CGL JSO/AAO or special
            recruitments), cumulative PwBD + OBC/SC-ST rules, and Ex-Servicemen relaxations vary per
            gazette notification.
          </p>
        </section>

        {/* Worked Leap-Year & Exam Examples */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Worked Leap-Year &amp; Exam Cut-Off Examples
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Worked Example 1 · Leap-Year Born (29 Feb 2004)
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Exact Leap Anniversary &amp; Non-Leap Observance
              </h3>
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                For a candidate born on <code className="text-gray-200">29 Feb 2004</code>:
              </p>
              <ul className="font-mono tabular-nums text-xs text-gray-300 space-y-1.5">
                <li>
                  • On <strong className="text-white">29 Feb 2024</strong> (leap year):{" "}
                  <strong className="text-blue-400">20 Years, 0 Months, 0 Days</strong> (7,305
                  days; Next birthday today!)
                </li>
                <li>
                  • On <strong className="text-white">28 Feb 2025</strong> (non-leap year):{" "}
                  <strong className="text-yellow-300">20 Years, 11 Months, 30 Days</strong>{" "}
                  (7,670 days; 1 day until 01 Mar birthday observance)
                </li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Worked Example 2 · UPSC / SSC Cut-Off (01 Aug 2026)
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Candidate Born 15 May 2002
              </h3>
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                Checking age eligibility as on <code className="text-gray-200">01 Aug 2026</code>:
              </p>
              <ul className="font-mono tabular-nums text-xs text-gray-300 space-y-1.5">
                <li>
                  • Exact Age:{" "}
                  <strong className="text-blue-400">24 Years, 2 Months, 17 Days</strong>
                </li>
                <li>• Total Elapsed: 290 months + 17 days (8,844 days / 212,256 hours)</li>
                <li>• Weeks Breakdown: 1,263 weeks + 3 days</li>
                <li>• Next Birthday Countdown: 287 days remaining</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>Official Exam Notification Disclaimer:</strong> Central and state recruitment
            commissions (UPSC, SSC, IBPS, SBI, Railways RRB, and State PSCs) specify exact
            inclusive/exclusive age cut-off rules, &ldquo;born not earlier than / not later
            than&rdquo; dates, and category-specific upper age relaxations (OBC, SC, ST, EWS,
            PwBD, Ex-Servicemen) in each official gazette or recruitment notification. Always
            verify your final eligibility directly against the official notification PDF before
            submitting an application or fee.
          </div>
        </section>

        <FormulaVerificationNote
          formulaSummary="Computes exact chronological years, months, and days using UTC calendar validation (1900–2100), borrowing days from the actual preceding month length, counting exact elapsed leap days, and projecting next-birthday countdowns (with 01 Mar fallback for 29 Feb in non-leap years)."
          sourceNote="All date calculations execute strictly in your browser without sending personal birth dates to any server."
        />

        <FaqSection items={faqs} />

        {/* Related Tools */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2">
            Related Student &amp; Everyday Calculators
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Preparing applications, essays, or education loan budgets? Switch between these tools
            with zero login.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href="/tools/cgpa-to-percentage"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🎓 CGPA to Percentage Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert CBSE, VTU, JNTU, Mumbai Univ &amp; SPPU CGPA or marks to percentage.
              </div>
            </Link>
            <Link
              href="/tools/word-character-counter"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📝 Word &amp; Character Counter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Verify UPSC Mains essays, SOPs, and character limits with reading time.
              </div>
            </Link>
            <Link
              href="/tools/loan-emi-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🏦 Loan EMI Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Calculate monthly EMIs and repayment schedules for education, car, or home loans.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
