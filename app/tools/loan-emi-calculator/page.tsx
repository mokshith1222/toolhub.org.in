import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import LoanEmiCalculator from "@/components/LoanEmiCalculator";
import { calculateLoanEmi } from "@/lib/calculators";
import { SITE_URL } from "@/lib/catalog";
import { formatInr2 } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Loan EMI Calculator India – Home, Car & Bike",
  description:
    "Calculate monthly loan EMI in ₹, total interest, and year-by-year amortization for Home, Car, Bike, and Personal loans with reducing-balance math.",
  path: "/tools/loan-emi-calculator",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Indian Loan EMI Calculator",
  url: `${SITE_URL}/tools/loan-emi-calculator`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "All",
  browserRequirements: "Requires JavaScript. Requires HTML5.",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
  description:
    "Free browser-based EMI calculator for Indian Home, Car, Two-Wheeler, and Personal loans with Principal vs. Interest visual breakdown and year-by-year amortization schedule.",
};

const faqs: FaqEntry[] = [
  {
    question: "How is monthly Loan EMI calculated in India?",
    answerText:
      "Banks and NBFCs in India calculate standard Equated Monthly Instalments (EMI) using the monthly reducing-balance formula: EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1], where P is the principal loan amount, r is the monthly interest rate (Annual Rate ÷ 12 ÷ 100), and n is the loan tenure in months.",
  },
  {
    question: "Why is most of my EMI spent on interest during the initial years?",
    answerText:
      "Under a reducing-balance loan, each month's interest is charged on the remaining unpaid principal. Early in a 20-year home loan, the outstanding balance is highest, so interest consumes a large share of the EMI. As principal drops month by month, the interest share shrinks and principal repayment accelerates.",
  },
  {
    question: "How does increasing tenure affect my monthly EMI and total interest?",
    answerText:
      "Extending loan tenure lowers your monthly EMI outflow, making eligibility easier, but dramatically increases cumulative interest. For example, on a ₹50,00,000 home loan at 8.5% p.a. over 20 years, total interest is ₹54,13,878.80—exceeding the original ₹50 lakh principal.",
  },
  {
    question: "Does this calculator include processing fees, stamp duty, or GST?",
    answerText:
      "No. The calculator shows pure principal and interest repayment for your sanctioned loan amount. Actual borrowing costs also include lender processing fees, 18% GST on lender service fees, property stamp duty/registration, vehicle insurance, or optional loan protection cover.",
  },
  {
    question: "What happens when a bank changes a floating-rate home loan interest rate?",
    answerText:
      "When RBI repo-linked external benchmark (EBLR) or MCLR rates shift, lenders typically either extend/shorten your remaining tenure while keeping the EMI constant, or revise your monthly EMI. You can re-enter your current outstanding principal and revised rate here to model the new schedule.",
  },
  {
    question: "Can I calculate a zero-interest (0% APR) EMI plan?",
    answerText:
      "Yes. Enter 0 in the Interest Rate field. When the interest rate is 0%, the calculator divides principal equally across the selected number of months (EMI = Principal ÷ Months) with zero total interest.",
  },
];

const EMI_TABLE_TENURES_YEARS = [5, 10, 15, 20] as const;
const EMI_TABLE_RATES = [8.5, 9.0, 10.5] as const;

export default function LoanEmiCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Loan EMI Calculator" },
          ]}
        />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Loan EMI Calculator (India)
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Calculate your monthly <strong className="text-white">Equated Monthly Instalment (EMI)</strong>,
            total interest payable, Principal vs. Interest ratio, and year-by-year amortization schedule
            for Home, Car, Two-Wheeler, and Personal loans in ₹.
          </p>
        </header>

        <LoanEmiCalculator />

        {/* Reducing-Balance Formula Walkthrough */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Standard Reducing-Balance EMI Formula &amp; Walkthrough
          </h2>
          <div className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
              Standard Monthly Reducing-Balance Formula
            </div>
            <div className="font-mono text-sm sm:text-base text-yellow-300 mb-3">
              EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1]
            </div>
            <ul className="text-xs sm:text-sm text-gray-300 space-y-1">
              <li>
                <strong className="text-white font-mono">P</strong> = Principal loan amount in ₹
              </li>
              <li>
                <strong className="text-white font-mono">r</strong> = Monthly interest rate = Annual Rate (%) ÷ 12 ÷ 100
              </li>
              <li>
                <strong className="text-white font-mono">n</strong> = Loan tenure in months (Years × 12)
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-white mb-2">
                Worked Example 1: ₹10 Lakh Car Loan (9%, 5 Years)
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                Principal <code className="text-gray-200">P = ₹10,00,000</code>, monthly rate{" "}
                <code className="text-gray-200">r = 9 ÷ 12 ÷ 100 = 0.0075</code>,{" "}
                <code className="text-gray-200">n = 60 months</code>:
              </p>
              <ul className="font-mono tabular-nums text-xs text-gray-300 space-y-1">
                <li>• Monthly EMI: <strong className="text-blue-400">₹20,758.36</strong></li>
                <li>• Total Payable (60 × EMI): ₹12,45,501.31</li>
                <li>• Total Interest: ₹2,45,501.31 (19.7%)</li>
                <li>• Principal Share: 80.3%</li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-white mb-2">
                Worked Example 2: ₹50 Lakh Home Loan (8.5%, 20 Years)
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                Principal <code className="text-gray-200">P = ₹50,00,000</code>, monthly rate{" "}
                <code className="text-gray-200">r = 8.5 ÷ 12 ÷ 100 ≈ 0.0070833</code>,{" "}
                <code className="text-gray-200">n = 240 months</code>:
              </p>
              <ul className="font-mono tabular-nums text-xs text-gray-300 space-y-1">
                <li>• Monthly EMI: <strong className="text-blue-400">₹43,391.16</strong></li>
                <li>• Total Payable (240 × EMI): ₹1,04,13,878.80</li>
                <li>• Total Interest: ₹54,13,878.80 (52.0%)</li>
                <li>• Principal Share: 48.0%</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>Illustrative Disclaimer:</strong> EMI figures and annual amortization schedules are
            computed strictly on a fixed monthly reducing-balance schedule for informational planning.
            They exclude bank processing fees, GST on lender charges, stamp duty, property valuation/legal
            fees, insurance premiums, prepayment/foreclosure rules, and floating benchmark rate revisions.
            Always confirm your final Key Fact Statement (KFS) and repayment schedule with your lender.
          </div>
        </section>

        {/* EMI & Total Interest per ₹10,00,000 Reference Table */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            EMI &amp; Total Interest Reference Table (Per ₹10,00,000 Loan)
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Compare monthly EMI and cumulative interest payable on a{" "}
            <strong className="text-gray-200">₹10,00,000</strong> reducing-balance loan across
            common Indian home, car, and personal loan rates. Multiply proportionally for ₹20L,
            ₹30L, or ₹50L loans.
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="EMI and total interest reference table per 10 lakh rupees loan"
            className="overflow-x-auto border border-gray-800 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Monthly EMI and total interest payable per ₹10,00,000 loan across 8.5%, 9.0%, and
                10.5% annual interest rates for 5, 10, 15, and 20 years
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Tenure
                  </th>
                  {EMI_TABLE_RATES.map((rate) => (
                    <th key={rate} scope="col" className="p-3.5 text-right whitespace-nowrap">
                      @ {rate.toFixed(1)}% p.a.
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                {EMI_TABLE_TENURES_YEARS.map((years) => (
                  <tr key={years} className="hover:bg-gray-900/60 transition-colors">
                    <th scope="row" className="p-3.5 font-semibold text-white whitespace-nowrap">
                      {years} Years{" "}
                      <span className="text-xs font-normal text-gray-400">({years * 12} mo)</span>
                    </th>
                    {EMI_TABLE_RATES.map((rate) => {
                      const res = calculateLoanEmi(1000000, rate, years * 12);
                      return (
                        <td
                          key={rate}
                          className="p-3.5 text-right font-mono tabular-nums whitespace-nowrap"
                        >
                          <div className="text-blue-400 font-semibold">
                            {res.valid ? `₹${formatInr2(res.monthlyEmi)} / mo` : "—"}
                          </div>
                          <div className="text-xs text-gray-400 mt-0.5">
                            Int: {res.valid ? `₹${formatInr2(res.totalInterest)}` : "—"}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <FormulaVerificationNote
          formulaSummary="Monthly Reducing-Balance EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1], where P is loan principal, r = Annual Rate ÷ 12 ÷ 100, and n is tenure in months (for 0% APR, EMI = P ÷ n)."
          sourceNote="Amortization tracks monthly reducing principal and closing balance. Excludes bank processing fees, 18% GST on lender fees, insurance, and floating benchmark rate changes."
        />

        <FaqSection items={faqs} />

        {/* Cross Links */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2">
            Explore Related Planning Tools
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Buying a vehicle or plot of land? Pair your EMI estimate with running costs, plot conversions, or tax math.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/tools/sip-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📈 SIP &amp; Step-Up SIP Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Project mutual fund SIP wealth and annual step-up returns to prepay loans faster.
              </div>
            </Link>
            <Link
              href="/tools/fuel-cost-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                ⛽ Fuel Cost Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Estimate monthly vehicle fuel cost alongside your car or bike EMI.
              </div>
            </Link>
            <Link
              href="/tools/land-area-converter"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📐 Land Area Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert Square Feet, Guntha, Cent, Acre, Hectare, Ground, and Bigha.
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
                Compute CGST, SGST, and IGST on equipment, fees, or invoices.
              </div>
            </Link>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Education Loan &amp; Borrower Eligibility Helpers
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/tools/cgpa-to-percentage"
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  🎓 CGPA to Percentage Converter
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Convert CBSE, VTU, JNTU, Mumbai Univ, or SPPU grades to percentage for education loan and scholarship forms.
                </div>
              </Link>
              <Link
                href="/tools/age-calculator"
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  📅 Age &amp; Cut-Off Date Calculator
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Check exact applicant age in years, months, and days for loan tenure limits or exam eligibility cut-off dates.
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
