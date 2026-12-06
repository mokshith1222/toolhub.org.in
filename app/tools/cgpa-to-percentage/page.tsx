import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CgpaCalculator from "@/components/CgpaCalculator";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import { CGPA_SCHEMES, convertCgpaToPercentage, type CgpaSchemeId } from "@/lib/calculators";
import { SITE_URL } from "@/lib/catalog";
import { CGPA_UNIVERSITY_PAGES } from "@/lib/cgpaPages";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "CGPA to Percentage – CBSE, VTU, JNTU & SPPU",
  description:
    "Convert CGPA to percentage for CBSE (×9.5), VTU, JNTU, Mumbai University & SPPU, or calculate marks percentage instantly in your browser.",
  path: "/tools/cgpa-to-percentage",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "University CGPA to Percentage Converter",
  url: `${SITE_URL}/tools/cgpa-to-percentage`,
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
  description:
    "Free browser-based CGPA to Percentage and Marks Percentage calculator supporting CBSE (×9.5), VTU CBCS, VTU 2021, JNTU, Mumbai University, SPPU Pune, and standard 10-point university scales.",
};

const SCHEME_TABLE_ORDER: CgpaSchemeId[] = [
  "cbse",
  "vtu_cbcs",
  "vtu_2021",
  "jntu",
  "mumbai_cbcs",
  "sppu",
  "direct_10",
];

const faqs: FaqEntry[] = [
  {
    question: "How do I convert CBSE CGPA to percentage?",
    answerText:
      "Multiply your overall CBSE CGPA (on a 10-point scale) by 9.5 to get your indicative percentage. For example, a 9.2 CGPA equals 9.2 × 9.5 = 87.40%. The 9.5 factor was introduced by CBSE based on the historical average marks of top-scoring students.",
  },
  {
    question: "Which VTU formula should I use: (CGPA − 0.75) × 10 or CGPA × 10?",
    answerText:
      "VTU students under the 2015 and 2018 CBCS schemes typically use (CGPA − 0.75) × 10 (where CGPA must be at least 0.75), while students admitted under the revised 2021 regulations follow the direct CGPA × 10 rule. Always verify your admission batch and applicable VTU circular on your official marks card.",
  },
  {
    question: "How does JNTU convert CGPA to percentage?",
    answerText:
      "Under common JNTUH, JNTUK, and JNTUA R16/R18+ regulations, the standard formula is (CGPA − 0.5) × 10 (for CGPA ≥ 0.5). For instance, an 8.0 CGPA converts to (8.0 − 0.5) × 10 = 75.00%. Check the reverse side of your JNTU consolidated memorandum of marks to confirm your regulation.",
  },
  {
    question: "What formulas do Mumbai University and SPPU Pune use?",
    answerText:
      "Mumbai University's 10-point Choice Based Credit System (CBCS) commonly converts CGPA using 7.1 × CGPA + 11 (e.g., 8.0 CGPA = 67.80%), whereas older 7-point systems use a separate conversion table. Savitribai Phule Pune University (SPPU) often uses an illustrative 8.8 multiplier (CGPA × 8.8), though official certificates can apply grade-band equations—check your degree certificate formula.",
  },
  {
    question: "Can I convert semester SGPA with the same formula as overall CGPA?",
    answerText:
      "Most Indian universities define the conversion equation in terms of final CGPA on the consolidated marksheet, though students often use the same university formula on semester SGPA for an informal percentage estimate. For official job, GATE, or college applications, calculate from your official cumulative CGPA or total marks as required by the portal.",
  },
  {
    question: "How do I calculate percentage from obtained marks and total marks?",
    answerText:
      "Switch to the Marks → Percentage tab, enter your Obtained Marks and Maximum Total Marks (such as 438 out of 500), and the tool applies (Obtained ÷ Total) × 100 immediately. Use this when boards or competitive application forms ask for aggregate marks instead of grade points.",
  },
];

export default function CgpaToPercentagePage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "CGPA to Percentage" },
          ]}
        />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            University CGPA to Percentage Converter
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Convert your 10-point CGPA to percentage instantly using{" "}
            <strong className="text-white">
              CBSE (×9.5), VTU CBCS &amp; 2021, JNTU, Mumbai University, SPPU Pune
            </strong>
            , or Anna / 10× scales—or switch tabs to compute exact{" "}
            <strong className="text-white">Marks Percentage</strong>.
          </p>
        </header>

        <CgpaCalculator />

        {/* University Formula Comparison Table */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Indian Board &amp; University CGPA Formula Comparison Table
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Each Indian university board sets its own CGPA-to-percentage conversion rule. Compare
            all supported formulas below at a sample <strong className="text-gray-200">8.0 CGPA</strong>.
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Indian board and university CGPA formula comparison table"
            className="overflow-x-auto border border-gray-800 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                CGPA to percentage formulas, minimum thresholds, and 8.0 CGPA sample conversions across Indian boards and universities
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5">Board / University</th>
                  <th scope="col" className="p-3.5">Conversion Formula</th>
                  <th scope="col" className="p-3.5">8.0 CGPA Example</th>
                  <th scope="col" className="p-3.5">Min CGPA &amp; Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {SCHEME_TABLE_ORDER.map((id) => {
                  const s = CGPA_SCHEMES[id];
                  const samplePct = s.compute(8.0);
                  return (
                    <tr key={id} className="hover:bg-gray-950/60 transition-colors">
                      <td className="p-3.5 font-medium text-white">{s.name}</td>
                      <td className="p-3.5 font-mono text-yellow-300 whitespace-nowrap">
                        {s.formulaLabel}
                      </td>
                      <td className="p-3.5 font-mono tabular-nums text-blue-400 font-semibold whitespace-nowrap">
                        {samplePct.toFixed(2)}%
                      </td>
                      <td className="p-3.5 text-gray-400">
                        Min {s.minCgpa} CGPA — {s.note}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            How to Convert CGPA or Marks to Percentage Step by Step
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 1 · Pick Your Mode
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Choose <strong className="text-gray-200">CGPA → Percentage</strong> for grade-point
                transcripts, or switch to{" "}
                <strong className="text-gray-200">Marks → Percentage</strong> when you have
                obtained and total marks.
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 2 · Select Your Board or University
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Tap a quick preset chip (CBSE ×9.5, VTU CBCS, VTU 2021, JNTU, Mumbai Univ, SPPU,
                or Anna / 10×) or choose from the grading scale dropdown.
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 3 · Enter Your CGPA or Marks
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Type your score (for example <code className="text-gray-200">9.2</code> CGPA or{" "}
                <code className="text-gray-200">438 / 500</code> marks). Out-of-bounds values like
                VTU CBCS below <code className="text-gray-200">0.75</code> are flagged immediately.
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 4 · Copy, Share &amp; Cross-Check
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Review the exact <code className="text-gray-200">0.00%</code> figure and
                indicative class band, copy or share via WhatsApp, and verify against your official
                marksheet formula.
              </p>
            </li>
          </ol>

          <div className="mt-5 bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>Official Transcript Verification Disclaimer:</strong> Indian universities and
            autonomous colleges periodically revise grading ordinances across admission batches
            (for example VTU 2015/2018 CBCS vs. 2021 regulations, Mumbai University 7-point vs.
            10-point CBCS, or SPPU grade-band formulas). Always verify the exact conversion
            formula printed on the back of your official marksheet, provisional certificate, or
            examination circular before filling GATE, CAT, UPSC, SSC, or campus placement forms.
          </div>
        </section>

        <FormulaVerificationNote
          formulaSummary="Applies official public board/university CGPA formulas: CBSE (CGPA × 9.5), VTU CBCS ((CGPA − 0.75) × 10), VTU 2021 & Anna (CGPA × 10), JNTU ((CGPA − 0.5) × 10), Mumbai 10-Pt CBCS (7.1 × CGPA + 11), SPPU (CGPA × 8.8), and Marks % ((Obtained ÷ Total) × 100)."
          sourceNote="Results are clamped to [0%, 100%] for CGPA conversions and run locally with zero server storage."
        />

        <FaqSection items={faqs} />

        {/* Browse University-Specific CGPA Converters */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <h2 className="text-2xl font-bold text-white">
              Browse University-Specific CGPA Converters
            </h2>
            <Link
              href="/guides/cgpa-to-percentage-india-vtu-jntu-cbse"
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Read Full Indian CGPA Formulas Guide →
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mb-5">
            Open a dedicated converter pre-configured with your board or university rule, circular
            guidance, and a ready-to-read percentage chart:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CGPA_UNIVERSITY_PAGES.map((spec) => {
              const scheme = CGPA_SCHEMES[spec.schemeId];
              const sample = convertCgpaToPercentage(8.0, spec.schemeId);
              return (
                <Link
                  key={spec.slug}
                  href={`/tools/cgpa-to-percentage/${spec.slug}`}
                  className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1">
                    {spec.badge}
                  </div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {spec.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-1.5">
                    {scheme.formulaLabel} · 8.0 ={" "}
                    {sample.valid ? `${sample.percentage.toFixed(2)}%` : "—"}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Related Tools */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2">
            Related Student &amp; Everyday Calculators
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Applying for competitive exams, comparing university rules, or planning education loans?
            Explore these companion tools and guides.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/guides/cgpa-to-percentage-india-vtu-jntu-cbse"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📖 Indian CGPA Formulas Guide
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Compare CBSE, VTU CBCS &amp; 2021, JNTU, Mumbai Univ, and SPPU circular rules side
                by side.
              </div>
            </Link>
            <Link
              href="/tools/age-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📅 Age &amp; Exam Cut-Off Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Check exact years, months, and days on UPSC, SSC, IBPS, or custom cut-off dates.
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
                Check essay, SOP, and UPSC Mains word limits with reading &amp; speaking time.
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
                Estimate monthly EMI and interest schedules for education, car, or home loans.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
