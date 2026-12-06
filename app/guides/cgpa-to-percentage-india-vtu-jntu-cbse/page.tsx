import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import { CGPA_SCHEMES, type CgpaSchemeId } from "@/lib/calculators";
import { LOGO_URL, SITE_URL } from "@/lib/catalog";
import { CGPA_UNIVERSITY_PAGES } from "@/lib/cgpaPages";
import { createPageMetadata } from "@/lib/metadata";

const PAGE_PATH = "/guides/cgpa-to-percentage-india-vtu-jntu-cbse";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const GUIDE_TITLE = "CGPA to Percentage Formulas in India: CBSE, VTU, JNTU & University Guide";

export const metadata = createPageMetadata({
  title: "CGPA to Percentage Formulas: CBSE, VTU & JNTU Guide",
  absoluteTitle: true,
  ogTitle: `${GUIDE_TITLE} | ToolHub`,
  description:
    "Compare official Indian CGPA to percentage formulas for CBSE (×9.5), VTU CBCS & 2021, JNTU R16–R22, Mumbai Univ, SPPU & Anna Univ with reverse % math.",
  path: PAGE_PATH,
  type: "article",
  publishedTime: "2026-12-06T00:00:00.000Z",
  modifiedTime: "2026-12-06T00:00:00.000Z",
  authors: ["Mokshith Naik"],
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${PAGE_URL}#article`,
  headline: GUIDE_TITLE,
  description:
    "Reference guide comparing official Indian CGPA-to-percentage conversion formulas across CBSE, VTU CBCS & 2021, JNTU R16–R22, Mumbai University, SPPU Pune, and Anna University, plus reverse percentage-to-CGPA conversions.",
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

const SCHEME_ORDER: CgpaSchemeId[] = [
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
    question: "Why does an 8.0 CGPA convert to different percentages across Indian universities?",
    answerText:
      "Indian boards and universities adopt distinct grading calibration rules. An 8.0 CGPA equals 76.00% under CBSE (× 9.5), 75.00% under JNTU ((8.0 − 0.5) × 10), 72.50% under VTU CBCS ((8.0 − 0.75) × 10), 67.80% under Mumbai University (7.1 × 8.0 + 11), 70.40% under SPPU (× 8.8), and 80.00% under VTU 2021 / Anna University (× 10).",
  },
  {
    question: "Which VTU formula applies to me: (CGPA − 0.75) × 10 or CGPA × 10?",
    answerText:
      "Students admitted under the 2015 and 2018 VTU CBCS schemes use Percentage = (CGPA − 0.75) × 10 (making 6.75 CGPA = 60% and 7.75 CGPA = 70%), whereas students governed by VTU 2021 NEP regulations use direct CGPA × 10. Always check your USN batch and official VTU circular.",
  },
  {
    question: "What is the official JNTU R16, R18, R20 & R22 CGPA to percentage formula?",
    answerText:
      "Across JNTUH Hyderabad, JNTUK Kakinada, and JNTUA Anantapuramu 10-point grading regulations, the standard formula is Percentage = (CGPA − 0.5) × 10. For example, 7.5 CGPA converts to 70.00%, and 8.0 CGPA converts to 75.00%.",
  },
  {
    question: "Why does 10.0 CGPA equal 82% in Mumbai University and 95% in CBSE?",
    answerText:
      "Mumbai University's 10-point CBCS circular uses the linear offset equation 7.1 × CGPA + 11, which yields 82.00% at a 10.0 CGPA. CBSE uses an empirical 9.5 equivalence factor based on historical Class X A1/A2 marks averages, capping 10.0 CGPA at an indicative 95.00%.",
  },
  {
    question: "How do I reverse-calculate CGPA from a percentage score?",
    answerText:
      "Invert your board or university formula algebraically—for instance, CBSE uses Percentage ÷ 9.5, JNTU uses (Percentage ÷ 10) + 0.5, VTU CBCS uses (Percentage ÷ 10) + 0.75, and Mumbai University uses (Percentage − 11) ÷ 7.1 within its valid 11%–82% output range.",
  },
];

export default function CgpaToPercentageGuidePage() {
  return (
    <>
      <JsonLd data={articleSchema} />

      <article className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
            { name: "CGPA to Percentage Formulas" },
          ]}
        />

        {/* Article Header */}
        <header className="mb-8">
          <div className="inline-block text-xs uppercase tracking-wider font-semibold text-indigo-300 bg-indigo-950/70 border border-indigo-800/70 px-3 py-1 rounded-full mb-3">
            Indian Education &amp; Grading Reference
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
            Applying for GATE, CAT, campus placements, education loans, or foreign admissions?
            Because there is no single nationwide multiplier in India, converting an{" "}
            <strong className="text-white">8.0 CGPA</strong> can produce anywhere from{" "}
            <strong className="text-white">67.80% to 80.00%</strong> depending on your board or
            university ordinance. Use this complete formula reference to avoid submission errors.
          </p>
        </header>

        {/* Table of Contents */}
        <nav
          aria-label="Table of contents"
          className="mb-6 bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6"
        >
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-3">
            In This Guide
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-blue-400">
            <li>
              <a
                href="#comparison-table"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                1. All 7 Indian CGPA Formulas Side by Side
              </a>
            </li>
            <li>
              <a
                href="#jntu-vtu-rules"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                2. JNTU (R16–R22) &amp; VTU (CBCS vs. 2021 NEP)
              </a>
            </li>
            <li>
              <a
                href="#cbse-mumbai-sppu-anna"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                3. CBSE, Mumbai Univ, SPPU &amp; Anna Univ Rules
              </a>
            </li>
            <li>
              <a
                href="#reverse-percentage-math"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                4. Reverse Percentage → CGPA &amp; Marks % Math
              </a>
            </li>
            <li>
              <a
                href="#faqs"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                5. Frequently Asked Questions
              </a>
            </li>
            <li>
              <a
                href="#university-tools"
                className="hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                6. University Calculators &amp; Exam Tools
              </a>
            </li>
          </ol>
        </nav>

        {/* Top Interactive CGPA Tool CTA Banner */}
        <section
          aria-label="Interactive CGPA Converter shortcut"
          className="bg-gradient-to-r from-blue-900/30 to-indigo-900/20 border border-blue-800/50 rounded-2xl p-5 sm:p-6 mb-10 space-y-4"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-white font-semibold text-base sm:text-lg mb-1">
                Convert your CGPA or Percentage instantly
              </h2>
              <p className="text-xs sm:text-sm text-gray-300">
                Switch between CBSE, VTU CBCS/2021, JNTU, Mumbai Univ, SPPU, Anna Univ, reverse % → CGPA, and Marks %.
              </p>
            </div>
            <Link
              href="/tools/cgpa-to-percentage"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Open CGPA Converter →
            </Link>
          </div>

          <div className="pt-3 border-t border-blue-800/40">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-300 mb-2">
              Pre-Configured University &amp; Board Calculators
            </div>
            <div className="flex flex-wrap gap-2">
              {CGPA_UNIVERSITY_PAGES.map((uni) => (
                <Link
                  key={uni.slug}
                  href={`/tools/cgpa-to-percentage/${uni.slug}`}
                  className="text-xs font-medium bg-gray-950/90 hover:bg-gray-900 border border-gray-800 hover:border-blue-500/60 text-gray-200 hover:text-white px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {uni.shortName}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Side-by-Side Comparison Table of all 7 CGPA_SCHEMES */}
        <section id="comparison-table" className="scroll-mt-20 mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white">
            1. Side-by-Side Comparison: All 7 Indian CGPA Formulas
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Notice how dramatically an identical <strong className="text-white">8.0 CGPA</strong> changes
            across Indian boards and engineering universities—from{" "}
            <strong className="text-white">67.80%</strong> at Mumbai University to{" "}
            <strong className="text-white">80.00%</strong> on a direct 10× scale.
          </p>

          <p className="text-xs text-gray-400 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Comparison table of 7 Indian CGPA to percentage formulas"
            className="overflow-x-auto border border-gray-800 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Comparison of 7 Indian CGPA to percentage schemes including forward formula, inverse formula, 8.0 CGPA result, and official caveats
              </caption>
              <thead className="bg-gray-900 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">Board / University</th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">Forward Formula</th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">Inverse (% → CGPA)</th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">8.0 CGPA</th>
                  <th scope="col" className="p-3.5">Official Caveat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                {SCHEME_ORDER.map((id) => {
                  const s = CGPA_SCHEMES[id];
                  const ex8 = s.compute(8.0);
                  return (
                    <tr key={id} className="hover:bg-gray-900/60 transition-colors">
                      <th scope="row" className="p-3.5 font-semibold text-white">
                        {s.name}
                      </th>
                      <td className="p-3.5 font-mono text-yellow-300 whitespace-nowrap">
                        {s.formulaLabel}
                      </td>
                      <td className="p-3.5 font-mono text-gray-300 whitespace-nowrap">
                        {s.inverseFormulaLabel}
                      </td>
                      <td className="p-3.5 text-right font-mono tabular-nums text-blue-400 font-bold whitespace-nowrap">
                        {ex8.toFixed(2)}%
                      </td>
                      <td className="p-3.5 text-xs text-gray-400 leading-relaxed">
                        {s.note} (Valid: {s.minCgpa}–{s.maxCgpa} CGPA / {s.minPct}%–{s.maxPct}%)
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 2: JNTU & VTU Walkthrough */}
        <section id="jntu-vtu-rules" className="scroll-mt-20 mb-10 space-y-5 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            2. Engineering Rules: JNTU (R16–R22) &amp; VTU (CBCS vs. 2021 NEP)
          </h2>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-white">
                JNTU (JNTUH, JNTUK &amp; JNTUA — R16, R18, R20 &amp; R22)
              </h3>
              <Link
                href="/tools/cgpa-to-percentage/jntu"
                className="text-xs font-semibold text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Open JNTU Calculator →
              </Link>
            </div>
            <p className="text-xs sm:text-sm text-gray-300">
              Across Jawaharlal Nehru Technological University Hyderabad (JNTUH), Kakinada (JNTUK), and
              Anantapuramu (JNTUA) 10-point R16 through R22 regulations, an offset of <code className="text-yellow-300">0.5</code>{" "}
              is subtracted before multiplying by <code className="text-yellow-300">10</code>:
            </p>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 font-mono text-xs sm:text-sm text-yellow-300">
              Percentage = (CGPA − 0.5) × 10 &nbsp;|&nbsp; Example: 7.5 CGPA = (7.5 − 0.5) × 10 = 70.00%
            </div>
            <p className="text-xs text-gray-400">
              Note: A <code className="text-gray-200">6.5 CGPA</code> equals <strong className="text-white">60.00%</strong>{" "}
              (standard IT campus placement threshold) and <code className="text-gray-200">8.0 CGPA</code> equals{" "}
              <strong className="text-white">75.00%</strong>. Always verify the back of your Consolidated Marks Memo (CMM).
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-white">
                VTU Belagavi (2015/2018 CBCS vs. 2021 NEP Scheme)
              </h3>
              <Link
                href="/tools/cgpa-to-percentage/vtu"
                className="text-xs font-semibold text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Open VTU Calculator →
              </Link>
            </div>
            <p className="text-xs sm:text-sm text-gray-300">
              VTU engineering students must distinguish carefully between two admission regulations:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 space-y-1.5">
                <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                  2015 / 2018 CBCS Scheme
                </div>
                <div className="font-mono text-sm text-yellow-300">(CGPA − 0.75) × 10</div>
                <p className="text-xs text-gray-400">
                  6.75 CGPA = <strong className="text-gray-200">60.00%</strong> (First Class) ·
                  7.75 CGPA = <strong className="text-gray-200">70.00%</strong> (Distinction).
                </p>
              </div>
              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 space-y-1.5">
                <div className="text-xs font-semibold text-green-400 uppercase tracking-wider">
                  2021 NEP / Revised Scheme
                </div>
                <div className="font-mono text-sm text-yellow-300">CGPA × 10</div>
                <p className="text-xs text-gray-400">
                  Direct 10× scaling where 7.75 CGPA = <strong className="text-gray-200">77.50%</strong>{" "}
                  and 8.5 CGPA = <strong className="text-gray-200">85.00%</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: CBSE, Mumbai University, SPPU & Anna University */}
        <section id="cbse-mumbai-sppu-anna" className="scroll-mt-20 mb-10 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            3. CBSE (×9.5), Mumbai University, SPPU Pune &amp; Anna University
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">CBSE (× 9.5 Multiplier)</h3>
                <Link href="/tools/cgpa-to-percentage/cbse" className="text-xs text-blue-400 hover:underline">
                  CBSE Tool →
                </Link>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Uses <code className="text-yellow-300">CGPA × 9.5</code> for Class X overall indicative
                percentage and <code className="text-gray-200">Grade Point × 9.5</code> per subject.
                Even a perfect 10.0 CGPA caps at an indicative <strong className="text-white">95.00%</strong>.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">Mumbai University (7.1× + 11)</h3>
                <Link href="/tools/cgpa-to-percentage/mumbai-university" className="text-xs text-blue-400 hover:underline">
                  Mumbai Tool →
                </Link>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Under Mumbai University&apos;s 10-point CBCS circular,{" "}
                <code className="text-yellow-300">7.1 × CGPA + 11</code> yields <strong className="text-white">67.80%</strong>{" "}
                at 8.0 CGPA and <strong className="text-white">82.00%</strong> at 10.0 CGPA. Older 7-point
                CBSGS batches follow separate conversion tables.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">SPPU Pune (× 8.8 Indicative)</h3>
                <Link href="/tools/cgpa-to-percentage/sppu-pune-university" className="text-xs text-blue-400 hover:underline">
                  SPPU Tool →
                </Link>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Many placement portals convert SPPU CGPA via <code className="text-yellow-300">CGPA × 8.8</code>{" "}
                (8.5 CGPA = <strong className="text-white">74.80%</strong>). However, several SPPU Engineering
                ordinances use piecewise grade-band equations—check your final marksheet table.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">Anna Univ &amp; 10-Pt Scales (× 10)</h3>
                <Link href="/tools/cgpa-to-percentage/anna-university" className="text-xs text-blue-400 hover:underline">
                  Anna Tool →
                </Link>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Anna University Chennai (R2017/R2021), AKTU, and many NITs/BITS programs map 10-point
                CGPA via <code className="text-yellow-300">CGPA × 10</code> (e.g., 8.5 CGPA ={" "}
                <strong className="text-white">85.00%</strong>).
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Reverse Percentage -> CGPA & Marks Percentage Math */}
        <section id="reverse-percentage-math" className="scroll-mt-20 mb-10 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            4. Reverse Percentage → CGPA Math &amp; Marks Percentage
          </h2>
          <p>
            When international admissions or job portals ask for a 10-point CGPA equivalent from your percentage,
            solve the university&apos;s forward rule in reverse—while respecting valid domain boundaries:
          </p>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3 text-xs sm:text-sm">
            <ul className="space-y-2 font-mono text-gray-300">
              <li>
                • <strong className="text-white font-sans">CBSE Reverse:</strong>{" "}
                <span className="text-yellow-300">Percentage ÷ 9.5</span>{" "}
                <span className="text-gray-400 font-sans">(valid up to 95%, e.g., 85.5% ÷ 9.5 = 9.00 CGPA)</span>
              </li>
              <li>
                • <strong className="text-white font-sans">VTU CBCS Reverse:</strong>{" "}
                <span className="text-yellow-300">(Percentage ÷ 10) + 0.75</span>{" "}
                <span className="text-gray-400 font-sans">(valid 0%–92.5%, e.g., 70% → 7.75 CGPA)</span>
              </li>
              <li>
                • <strong className="text-white font-sans">JNTU Reverse:</strong>{" "}
                <span className="text-yellow-300">(Percentage ÷ 10) + 0.5</span>{" "}
                <span className="text-gray-400 font-sans">(valid 0%–95%, e.g., 75% → 8.00 CGPA)</span>
              </li>
              <li>
                • <strong className="text-white font-sans">Mumbai Univ Reverse:</strong>{" "}
                <span className="text-yellow-300">(Percentage − 11) ÷ 7.1</span>{" "}
                <span className="text-gray-400 font-sans">(valid 11%–82%, e.g., 71.35% → 8.50 CGPA)</span>
              </li>
              <li>
                • <strong className="text-white font-sans">Direct Marks %:</strong>{" "}
                <span className="text-yellow-300">(Obtained Marks ÷ Maximum Total Marks) × 100</span>{" "}
                <span className="text-gray-400 font-sans">(use when transcript prints aggregate marks)</span>
              </li>
            </ul>
          </div>

          <div className="bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>Official Document Rule:</strong> Competitive portals (GATE, CAT, UPSC, SSC, and state PSUs)
            require you to apply your own degree-awarding university&apos;s official conversion circular. If your
            university issues absolute total marks alongside grades, use exact aggregate marks percentage unless
            explicitly instructed otherwise.
          </div>
        </section>

        <FormulaVerificationNote
          formulaSummary="Documents all 7 conversion schemes implemented in ToolHub: CBSE (CGPA × 9.5), VTU CBCS ((CGPA − 0.75) × 10), VTU 2021 & Anna (CGPA × 10), JNTU ((CGPA − 0.5) × 10), Mumbai 10-Pt CBCS (7.1 × CGPA + 11), and SPPU (CGPA × 8.8), plus inverse Percentage → CGPA formulas."
          sourceNote="Always verify batch-specific grading ordinances printed on the back of your official marksheet or university registrar circular."
        />

        <div id="faqs" className="scroll-mt-20">
          <FaqSection items={faqs} />
        </div>

        {/* Cross Links: All 6 University Converters + Age & Tools */}
        <section id="university-tools" className="scroll-mt-20 mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-2">
            Dedicated University CGPA Converters &amp; Exam Planning Tools
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-5">
            Launch a pre-configured calculator for your university or check government exam cut-off age eligibility:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {CGPA_UNIVERSITY_PAGES.map((uni) => (
              <Link
                key={uni.slug}
                href={`/tools/cgpa-to-percentage/${uni.slug}`}
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300 mb-1">
                  {uni.badge}
                </div>
                <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  {uni.title}
                </h3>
                <p className="text-xs text-gray-400 font-mono mt-1.5">
                  {CGPA_SCHEMES[uni.schemeId].formulaLabel}
                </p>
              </Link>
            ))}
          </div>

          <div className="pt-5 border-t border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href="/tools/cgpa-to-percentage"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🎓 All-in-One CGPA Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Switch between CGPA → %, Reverse % → CGPA, and Marks %.
              </div>
            </Link>
            <Link
              href="/tools/age-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                📅 Exam Cut-Off Age Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Check exact age and UPSC, SSC, or IBPS category relaxation windows.
              </div>
            </Link>
            <Link
              href="/tools"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🧰 Browse All ToolHub Tools
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Explore all 10+ calculators, converters, and state/route pages.
              </div>
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
