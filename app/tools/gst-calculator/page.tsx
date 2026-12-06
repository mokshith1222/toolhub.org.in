import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import GstCalculator from "@/components/GstCalculator";
import JsonLd from "@/components/JsonLd";
import { calculateGst } from "@/lib/calculators";
import { SITE_URL } from "@/lib/catalog";
import { formatInr2 } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "GST Calculator India – CGST, SGST & IGST",
  description:
    "Calculate Indian GST in ₹: add exclusive GST or extract inclusive GST at 3%, 5%, 12%, 18%, or 28% with instant CGST, SGST, and IGST breakdowns.",
  path: "/tools/gst-calculator",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Indian GST Calculator",
  url: `${SITE_URL}/tools/gst-calculator`,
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
    "Free online Indian GST calculator supporting exclusive (add GST) and inclusive (reverse GST extraction) modes with CGST, SGST, and IGST splits across 0.25%, 3%, 5%, 12%, 18%, 28%, and custom rates.",
};

const faqs: FaqEntry[] = [
  {
    question: "How do I calculate GST exclusive vs GST inclusive amounts?",
    answerText:
      "To add GST to a base price (exclusive mode), multiply the base amount by (Rate ÷ 100) and add it to the base. To remove GST from a final MRP or total receipt (inclusive/reverse mode), divide the total amount by (1 + Rate ÷ 100) to recover the pre-GST base amount, then subtract that base from the total.",
  },
  {
    question: "Why can't I just subtract 18% from an ₹1,180 inclusive bill?",
    answerText:
      "Subtracting 18% of ₹1,180 (₹212.40) yields ₹967.60, which is incorrect because the 18% tax was originally applied to the lower pre-tax base (₹1,000), not the gross total. Using the reverse GST formula ₹1,180 ÷ 1.18 accurately recovers the ₹1,000.00 base and ₹180.00 GST.",
  },
  {
    question: "What is the difference between CGST + SGST and IGST?",
    answerText:
      "Under India's Goods and Services Tax framework, intra-state supplies (buyer and seller in the same state or UT) split the GST rate equally into Central GST (CGST) and State/UT GST (SGST/UTGST). Inter-state supplies (across state borders or imports) charge Integrated GST (IGST) at the full combined rate.",
  },
  {
    question: "What are the common GST rate slabs in India?",
    answerText:
      "Common standard GST slabs include 0% (exempt essentials), 0.25% (rough precious/semi-precious stones), 3% (gold, silver, and jewellery), 5%, 12%, 18%, and 28%. Certain luxury or demerit goods also attract an additional GST Compensation Cess, which is not included in a basic percentage split.",
  },
  {
    question: "Does this calculator sync with live GSTN portal rates or HSN/SAC codes?",
    answerText:
      "No. This tool performs exact client-side arithmetic using the percentage rate you select or type. It does not query live GST portal APIs, verify HSN/SAC classifications, or compute item-specific compensation cess.",
  },
  {
    question: "Can I use custom GST percentages other than 5%, 12%, 18%, and 28%?",
    answerText:
      "Yes. You can enter any rate from 0% up to 1,000% (including decimals like 0.25% or 7.5%) in the Custom GST Rate field, and both the tax breakdown and CGST/SGST or IGST split update immediately.",
  },
];

const GST_SLAB_BENCHMARKS = [
  { rate: 3, examples: "Gold, silver & jewellery" },
  { rate: 5, examples: "Essential food & economy travel" },
  { rate: 12, examples: "Processed goods & business hotels" },
  { rate: 18, examples: "IT, consulting, SaaS & electronics" },
  { rate: 28, examples: "Automobiles, cement & luxury items" },
] as const;

export default function GstCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "GST Calculator" },
          ]}
        />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            GST Calculator (India)
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Add exclusive GST to quotes or extract included GST from MRP bills across{" "}
            <strong className="text-white">0.25%, 3%, 5%, 12%, 18%, and 28%</strong> slabs—with instant{" "}
            <strong className="text-white">CGST + SGST</strong> (intra-state) and{" "}
            <strong className="text-white">IGST</strong> (inter-state) breakdowns in ₹.
          </p>
        </header>

        <GstCalculator />

        {/* Formulas */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Indian GST Formulas: Exclusive vs. Inclusive (Reverse Math)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
                1. Exclusive Mode (Adding GST)
              </div>
              <div className="font-mono text-xs sm:text-sm text-yellow-300 space-y-1.5 mb-3">
                <div>GST Amount = Base × (Rate ÷ 100)</div>
                <div>Total Invoice = Base + GST Amount</div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Used when preparing B2B tax invoices, freelance quotes, or service estimates where GST is added on top of your net fee.
              </p>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
                2. Inclusive Mode (Reverse GST Extraction)
              </div>
              <div className="font-mono text-xs sm:text-sm text-yellow-300 space-y-1.5 mb-3">
                <div>Base Amount = Total ÷ (1 + Rate ÷ 100)</div>
                <div>GST Amount = Total − Base Amount</div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Used to back-calculate the pre-tax price and GST portion embedded inside retail MRP tags or GST-inclusive receipts.
              </p>
            </div>
          </div>

          <div className="mt-4 bg-gray-950 border border-gray-800 rounded-xl p-4 text-xs sm:text-sm text-gray-300">
            <strong className="text-white">Tax Split Rule:</strong> For intra-state supply,{" "}
            <code className="text-blue-400">CGST = GST ÷ 2</code> and{" "}
            <code className="text-blue-400">SGST = GST ÷ 2</code>. For inter-state supply,{" "}
            <code className="text-blue-400">IGST = Total GST</code>.
          </div>
        </section>

        {/* Indian GST Slab & Reverse Inclusive Extraction Table */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Indian GST Slab &amp; Reverse Inclusive Extraction Table (₹1,000 Sample)
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Quick reference showing ₹1,000 base price + GST invoice totals, intra-state CGST + SGST
            splits, and the exact reverse divisor and base-price multiplier to strip GST from MRP
            receipts.
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Indian GST slab and reverse extraction reference table"
            className="overflow-x-auto border border-gray-800 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Indian GST rate slabs (3%, 5%, 12%, 18%, 28%) with sample ₹1,000 exclusive invoice
                totals, CGST and SGST splits, and reverse GST extraction multipliers
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    GST Slab
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    ₹1,000 + GST Total
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    CGST + SGST Split
                  </th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Reverse Inclusive Multiplier
                  </th>
                  <th scope="col" className="p-3.5">
                    Typical Categories
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                {GST_SLAB_BENCHMARKS.map((slab) => {
                  const res = calculateGst(1000, slab.rate, "exclusive", "intra");
                  const divisor = (1 + slab.rate / 100).toFixed(2);
                  const baseMultiplier = (1 / (1 + slab.rate / 100)).toFixed(4);
                  return (
                    <tr key={slab.rate} className="hover:bg-gray-900/60 transition-colors">
                      <th scope="row" className="p-3.5 font-mono font-semibold text-white whitespace-nowrap">
                        {slab.rate}% GST
                      </th>
                      <td className="p-3.5 text-right font-mono tabular-nums text-blue-400 font-semibold whitespace-nowrap">
                        {res.valid ? `₹${formatInr2(res.totalAmount)}` : "—"}
                      </td>
                      <td className="p-3.5 text-right font-mono tabular-nums text-gray-200 whitespace-nowrap">
                        {res.valid
                          ? `₹${formatInr2(res.cgstAmount)} + ₹${formatInr2(res.sgstAmount)}`
                          : "—"}
                      </td>
                      <td className="p-3.5 font-mono text-yellow-300 whitespace-nowrap">
                        ÷ {divisor} (Base × {baseMultiplier})
                      </td>
                      <td className="p-3.5 text-gray-400">{slab.examples}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Worked Examples */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Worked Business &amp; Consumer Examples
          </h2>
          <div className="space-y-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-white mb-1.5">
                Example 1: Freelance or B2B Invoice (₹10,000 + 18% GST)
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mb-3">
                A consultant in Bengaluru bills a client within Karnataka ₹10,000 (excluding GST) under the 18% services slab:
              </p>
              <ul className="font-mono tabular-nums text-xs sm:text-sm text-gray-300 space-y-1">
                <li>• Net / Base Amount: ₹10,000.00</li>
                <li>• Total GST (18%): ₹10,000 × 0.18 = ₹1,800.00</li>
                <li>• Intra-State Split: CGST (9%) = ₹900.00 | SGST (9%) = ₹900.00</li>
                <li className="text-green-400 font-bold">• Final Invoice Total: ₹11,800.00 (or ₹1,800.00 IGST if inter-state)</li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="text-base font-semibold text-white mb-1.5">
                Example 2: Extracting 18% GST from an ₹1,180 MRP Receipt
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mb-3">
                You pay an MRP-inclusive total of ₹1,180 at a store and want to verify the underlying pre-GST base and tax for expense accounting:
              </p>
              <ul className="font-mono tabular-nums text-xs sm:text-sm text-gray-300 space-y-1">
                <li>• Gross Total (Incl. 18% GST): ₹1,180.00</li>
                <li>• Pre-GST Base Amount: ₹1,180 ÷ (1 + 18/100) = ₹1,180 ÷ 1.18 = ₹1,000.00</li>
                <li>• Extracted GST: ₹1,180.00 − ₹1,000.00 = ₹180.00</li>
                <li className="text-blue-400 font-bold">• Intra-State Split: CGST (9%) = ₹90.00 | SGST (9%) = ₹90.00</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>Official Slab &amp; Portal Caveat:</strong> This utility performs deterministic arithmetic in your
            browser. It does <strong>not</strong> connect to the GSTN portal, determine HSN/SAC taxability, apply
            composition-scheme turnover percentages, or add GST Compensation Cess. Always verify applicable product
            slabs and rounding rules against current CBIC / GST Council notifications or your chartered accountant.
          </div>
        </section>

        <FormulaVerificationNote
          formulaSummary="Exclusive GST: GST = Base × (Rate ÷ 100), Total = Base + GST. Inclusive (Reverse) GST: Base = Total ÷ (1 + Rate ÷ 100), GST = Total − Base. Intra-state supply splits GST 50/50 into CGST + SGST; inter-state supply charges full IGST."
          sourceNote="Follows standard Indian CBIC / GST Council rate arithmetic (0.25%, 3%, 5%, 12%, 18%, 28%, or custom %). Excludes HSN/SAC lookup and Compensation Cess."
        />

        <FaqSection items={faqs} />

        {/* Cross Links */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2">Related Financial &amp; Property Tools</h2>
          <p className="text-xs text-gray-400 mb-4">
            Planning a loan or evaluating real-estate measurements alongside taxes?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/tools/loan-emi-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🏦 Indian Loan EMI Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Compute monthly EMI, total interest, and year-by-year amortization for Home, Car, Bike, and Personal loans.
              </div>
            </Link>
            <Link
              href="/tools/land-area-converter"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📐 Indian Land Area Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert Square Feet, Gaj, Guntha, Cent, Acre, Hectare, Ground, and Bigha instantly.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
