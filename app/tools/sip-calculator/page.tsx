import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import SipCalculator from "@/components/SipCalculator";
import { calculateSip } from "@/lib/calculators";
import { SITE_URL } from "@/lib/catalog";
import { formatInrRounded } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "SIP & Step-Up SIP Calculator India",
  description:
    "Calculate mutual fund SIP returns and annual Step-Up SIP wealth in ₹. Inspect invested vs. estimated gains and year-by-year growth tables in your browser.",
  path: "/tools/sip-calculator",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SIP & Step-Up SIP Calculator (India)",
  url: `${SITE_URL}/tools/sip-calculator`,
  applicationCategory: "FinanceApplication",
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
    "Free browser-based Indian Mutual Fund SIP and Step-Up SIP calculator computing total invested capital, estimated compounding returns, final wealth corpus, and year-by-year schedules in ₹.",
};

const COMPARISON_HORIZONS = [5, 10, 15, 20, 25] as const;

const comparisonRows = COMPARISON_HORIZONS.map((years) => ({
  years,
  regular: calculateSip(10000, 12, years, 0),
  stepUp: calculateSip(10000, 12, years, 10),
}));

const workedRegular15 = calculateSip(10000, 12, 15, 0);
const workedStepUp15 = calculateSip(10000, 12, 15, 10);

const faqs: FaqEntry[] = [
  {
    question: "How is a regular Mutual Fund SIP return calculated?",
    answerText:
      "Monthly mutual fund SIP projections follow the annuity-due future value formula: FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r), where P is the monthly SIP amount in ₹, r is the monthly rate of return (Expected Annual Return ÷ 12 ÷ 100), and n is total monthly instalments (Years × 12).",
  },
  {
    question: "What is a Step-Up SIP and how much difference does 10% annual top-up make?",
    answerText:
      "A Step-Up (or Top-Up) SIP automatically raises your monthly SIP contribution by a fixed percentage each year as your salary grows. Starting at ₹10,000/month for 15 years at an illustrative 12% p.a. return, a regular SIP reaches roughly ₹50.46 lakh, whereas a 10% annual Step-Up SIP reaches about ₹86.44 lakh—adding nearly ₹35.98 lakh in total corpus.",
  },
  {
    question: "Does this SIP calculator compound returns monthly?",
    answerText:
      "Yes. Each monthly instalment is invested at the start of the month and compounded monthly using r = Annual Rate ÷ 12 ÷ 100. For Step-Up SIPs, the monthly contribution remains steady during each 12-month year and steps up once every 12 months by (1 + Step-Up % ÷ 100).",
  },
  {
    question: "Are Mutual Fund SIP returns guaranteed or net of tax and expense ratio?",
    answerText:
      "No. Mutual fund returns are market-linked and fluctuate over time; the annualized rate you enter is purely an illustrative benchmark. Calculations exclude fund expense ratios (TER), exit loads, inflation, and STCG/LTCG capital gains taxes.",
  },
  {
    question: "Can I model a 0% return scenario or small monthly SIPs like ₹500?",
    answerText:
      "Yes. Any positive monthly amount (such as ₹500, ₹1,000, or ₹25,000) is supported, and entering 0% expected annual return sums your exact invested instalments across the chosen horizon without compounding gains.",
  },
];

export default function SipCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "SIP Calculator" },
          ]}
        />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            SIP &amp; Step-Up SIP Calculator (India)
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Project your mutual fund <strong className="text-white">Systematic Investment Plan (SIP)</strong>{" "}
            wealth in ₹, compare regular SIPs against an <strong className="text-white">annual Step-Up SIP</strong>,
            and inspect year-by-year invested capital versus compounding gains.
          </p>
        </header>

        <SipCalculator />

        {/* Regular SIP vs. Step-Up SIP Formula Walkthrough */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Regular SIP vs. Step-Up SIP Formulas &amp; Worked Examples
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
                Regular Fixed SIP Formula (Annuity Due)
              </div>
              <div className="font-mono text-sm sm:text-base text-yellow-300 mb-3">
                FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r)
              </div>
              <ul className="text-xs sm:text-sm text-gray-300 space-y-1">
                <li>
                  <strong className="text-white font-mono">P</strong> = Fixed monthly SIP amount in ₹
                </li>
                <li>
                  <strong className="text-white font-mono">r</strong> = Monthly rate = Annual Return (%) ÷ 12 ÷ 100
                </li>
                <li>
                  <strong className="text-white font-mono">n</strong> = Total months = Tenure (Years) × 12
                </li>
                <li className="text-gray-400 text-xs pt-1">
                  When expected return is 0%, future value simplifies directly to{" "}
                  <code className="text-gray-200">FV = P × n</code>.
                </li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-green-400 mb-2">
                Annual Step-Up (Top-Up) SIP Progression
              </div>
              <div className="font-mono text-sm sm:text-base text-yellow-300 mb-3">
                SIP_y = P × (1 + g)^(y − 1)
              </div>
              <ul className="text-xs sm:text-sm text-gray-300 space-y-1">
                <li>
                  <strong className="text-white font-mono">SIP_y</strong> = Monthly contribution during year{" "}
                  <code className="text-gray-200">y</code>
                </li>
                <li>
                  <strong className="text-white font-mono">g</strong> = Annual step-up ratio = Step-Up (%) ÷ 100
                </li>
                <li>
                  <strong className="text-white font-mono">Balance</strong> ={" "}
                  <code className="text-gray-200">(Previous + SIP_y) × (1 + r)</code> each month
                </li>
                <li className="text-gray-400 text-xs pt-1">
                  Contribution increases once every 12 months while compounding continuously each month.
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-white mb-2">
                Worked Example 1: ₹10,000/mo Regular SIP (12%, 15 Years)
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                Monthly SIP <code className="text-gray-200">P = ₹10,000</code>,{" "}
                <code className="text-gray-200">r = 12 ÷ 12 ÷ 100 = 0.01</code>,{" "}
                <code className="text-gray-200">n = 180 months</code>:
              </p>
              <ul className="font-mono tabular-nums text-xs text-gray-300 space-y-1">
                <li>• Total Invested: ₹{formatInrRounded(workedRegular15.totalInvested)}</li>
                <li>• Estimated Returns: ₹{formatInrRounded(workedRegular15.estimatedReturns)}</li>
                <li>
                  • Final Corpus:{" "}
                  <strong className="text-blue-400">
                    ₹{formatInrRounded(workedRegular15.totalValue)}
                  </strong>
                </li>
                <li>• Wealth Multiple: {workedRegular15.returnMultiple.toFixed(2)}×</li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-white mb-2">
                Worked Example 2: ₹10,000/mo + 10% Annual Step-Up (12%, 15 Years)
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                Starting SIP <code className="text-gray-200">₹10,000/mo</code> growing{" "}
                <code className="text-gray-200">+10%/yr</code> (Year 15 SIP: ₹
                {formatInrRounded(
                  workedStepUp15.schedule[workedStepUp15.schedule.length - 1]?.monthlySip ?? 0
                )}
                /mo):
              </p>
              <ul className="font-mono tabular-nums text-xs text-gray-300 space-y-1">
                <li>• Total Invested: ₹{formatInrRounded(workedStepUp15.totalInvested)}</li>
                <li>• Estimated Returns: ₹{formatInrRounded(workedStepUp15.estimatedReturns)}</li>
                <li>
                  • Final Corpus:{" "}
                  <strong className="text-green-400">
                    ₹{formatInrRounded(workedStepUp15.totalValue)}
                  </strong>
                </li>
                <li>
                  • Extra Step-Up Wealth: +₹{formatInrRounded(workedStepUp15.extraStepUpGain)}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-5 bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>Market Risk &amp; Informational Disclaimer:</strong> Mutual fund investments are
            subject to market risks. Projected corpus figures assume a steady illustrative annualized
            rate of return compounded monthly for educational planning only—not SEBI-registered
            investment advice or guaranteed returns. Actual fund outcomes depend on market volatility,
            Total Expense Ratio (TER), exit loads, inflation, and applicable STCG/LTCG taxation.
          </div>
        </section>

        {/* SSR Horizon Comparison Table: Regular vs. 10% Step-Up SIP */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            5 to 25 Year Wealth Comparison: ₹10,000/mo Regular vs. 10% Step-Up SIP
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Illustrative comparison at <strong className="text-gray-200">12% p.a. expected return</strong>{" "}
            comparing a fixed <code className="text-gray-200">₹10,000/month</code> Regular SIP against
            a <code className="text-gray-200">10% annual Step-Up SIP</code> (values rounded to nearest ₹).
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Regular SIP versus 10% annual Step-Up SIP comparison table across 5 to 25 years"
            className="overflow-x-auto border border-gray-800 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Comparison of ₹10,000 per month Regular SIP versus 10% Annual Step-Up SIP at 12% p.a. across 5, 10, 15, 20, and 25 years
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">Tenure</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Regular Invested</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Regular Corpus (12%)</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Step-Up Invested</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">10% Step-Up Corpus</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">Extra Step-Up Gain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60 font-mono tabular-nums">
                {comparisonRows.map(({ years, regular, stepUp }) => (
                  <tr key={years} className="hover:bg-gray-900/60 transition-colors">
                    <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">
                      {years} Years
                    </th>
                    <td className="p-3.5 text-right whitespace-nowrap text-gray-300">
                      ₹{formatInrRounded(regular.totalInvested)}
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap text-blue-400 font-semibold">
                      ₹{formatInrRounded(regular.totalValue)}
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap text-gray-300">
                      ₹{formatInrRounded(stepUp.totalInvested)}
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap text-green-400 font-bold">
                      ₹{formatInrRounded(stepUp.totalValue)}
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap text-yellow-300 font-semibold">
                      +₹{formatInrRounded(stepUp.extraStepUpGain)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <FormulaVerificationNote
          formulaSummary="Regular SIP: FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r), where r = Annual Return ÷ 12 ÷ 100 and n = Years × 12. Step-Up SIP increases P annually by (1 + Step-Up % ÷ 100)^(year − 1) and compounds monthly."
          sourceNote="Runs deterministically inside your browser. Projections assume a constant illustrative return compounded monthly and exclude fund expense ratios, exit loads, inflation, and STCG/LTCG taxes."
        />

        <FaqSection items={faqs} />

        {/* Related Links */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2">
            Explore Related Finance &amp; Planning Tools
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Compare long-term wealth building with EMI borrowing costs, GST billing, or property and student calculators.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/tools/loan-emi-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🏦 Loan EMI Calculator (India)
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Compare Home, Car, and Personal loan EMI outflows against SIP returns.
              </div>
            </Link>
            <Link
              href="/tools/gst-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🧾 Indian GST Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Compute CGST, SGST, and IGST splits for business invoices and services.
              </div>
            </Link>
            <Link
              href="/tools/cgpa-to-percentage"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🎓 CGPA to Percentage Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert CBSE, VTU, JNTU, Mumbai University, and SPPU grades instantly.
              </div>
            </Link>
            <Link
              href="/tools/land-area-converter"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📐 Indian Land Area Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert Sq Ft, Gaj, Guntha, Cent, Acre, Hectare, Ground, and Bigha.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
