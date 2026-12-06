import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import WordCounter from "@/components/WordCounter";
import { SITE_URL } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Word & Character Counter – SEO & Case Tool",
  description:
    "Free word and character counter with reading time, SEO meta title & description bars, and one-click text case converters. Runs privately in your browser.",
  path: "/tools/word-character-counter",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Word & Character Counter",
  url: `${SITE_URL}/tools/word-character-counter`,
  applicationCategory: "UtilityApplication",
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
    "Free browser-based word counter, character counter (with and without spaces), sentence and paragraph analyzer, reading and speaking time estimator, SEO length checker, and case converter.",
};

const faqs: FaqEntry[] = [
  {
    question: "How are words counted in this Word & Character Counter?",
    answerText:
      "Text is trimmed of leading and trailing whitespace and split across one or more consecutive spaces, tabs, or line breaks. Hyphenated compounds like 'year-by-year' count as a single whitespace-delimited token, matching standard quick-count browser editors.",
  },
  {
    question: "What is the difference between characters with spaces and without spaces?",
    answerText:
      "Characters (with spaces) counts every visible letter, digit, punctuation mark, space, and line break in your text—the metric enforced by SEO title tags, X/Twitter, and SMS limits. Characters (no spaces) strips all whitespace characters so you can measure pure character density.",
  },
  {
    question: "How are reading time (~200 WPM) and speaking time (~130 WPM) calculated?",
    answerText:
      "Reading time divides total words by an average silent reading pace of 200 words per minute and rounds up to the nearest second. Speaking time uses a typical clear presentation pace of 130 words per minute so students and speakers can time speeches accurately.",
  },
  {
    question: "Why does Google Meta Title check 60 characters and Meta Description check 155?",
    answerText:
      "While Google technically truncates search snippets by pixel width (~600 px for titles and ~920 px for descriptions), 50–60 characters for titles and 140–155 characters for meta descriptions are practical writing guardrails to keep key wording visible without awkward cut-offs.",
  },
  {
    question: "Does the Sentence counter handle abbreviations like 'Dr.' or 'e.g.'?",
    answerText:
      "The browser analyzer splits sentences on terminal punctuation marks (., !, ?). Because it does not run a natural-language abbreviation parser, decimals like '3.14' or abbreviations such as 'Dr.' or 'e.g.' can add extra sentence breaks. Treat sentence count as a fast structural guide.",
  },
  {
    question: "Is any text I paste saved or sent to a server?",
    answerText:
      "No. Every keystroke, count update, case conversion, and space cleanup runs entirely inside your web browser's memory. Your essays, drafts, and client copy never leave your device.",
  },
];

export default function WordCharacterCounterPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Word & Character Counter" },
          ]}
        />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Word &amp; Character Counter
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Count words, characters (with and without spaces), sentences, paragraphs, and{" "}
            <strong className="text-white">reading / speaking time</strong> in real time—complete with
            SEO snippet limit bars and one-click text case formatting.
          </p>
        </header>

        <WordCounter />

        {/* 4-Step Usage Instructions */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            How to Use the Word &amp; Character Counter
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-300">
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 1 · Paste or Type
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Paste your draft into the editor or click <strong className="text-gray-200">Load Sample Text</strong> to test the live analyzer immediately.
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 2 · Review Metrics &amp; Pacing
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Check words, character counts (with/without spaces), sentences, paragraphs, and estimated reading (~200 WPM) and speaking (~130 WPM) durations.
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 3 · Check Target Limits
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Watch the live progress bars for Google Meta Titles (60), Meta Descriptions (155), X posts (280), and LinkedIn posts (3,000).
              </p>
            </li>
            <li className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Step 4 · Format &amp; Copy
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Apply <strong className="text-gray-200">UPPERCASE</strong>, <strong className="text-gray-200">lowercase</strong>,{" "}
                <strong className="text-gray-200">Title Case</strong>, <strong className="text-gray-200">Sentence case</strong>, or{" "}
                <strong className="text-gray-200">Remove Extra Spaces</strong>, then click <strong className="text-gray-200">Copy Text</strong>.
              </p>
            </li>
          </ol>
        </section>

        {/* Practical Use Cases */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Practical Everyday Use Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                Students, UPSC Mains &amp; Competitive Essays
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Stay strictly within 150-word, 250-word, or 1,000-word UPSC, university assignment, or SOP limits without guessing or manually tallying lines. Applying to colleges? Check your score with our{" "}
                <Link
                  href="/tools/cgpa-to-percentage"
                  className="text-blue-400 hover:underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  CGPA to Percentage Converter
                </Link>
                .
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                SEO Title &amp; Meta Description Snippets
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Draft clean page titles under 60 characters and summaries under 155 characters before publishing blog posts, product listings, or landing pages.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                Social Media Copy &amp; Speech Scripts
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Verify X (280-character) threads and LinkedIn (3,000-character) updates, or estimate presentation length at ~130 words per minute.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-white text-base mb-1.5">
                Quick Text Cleanup &amp; Case Fixes
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Strip accidental double spaces pasted from PDFs or emails and convert accidental CAPS LOCK paragraphs back into readable Sentence case.
              </p>
            </div>
          </div>

          <div className="mt-5 bg-gray-950 border border-gray-800 rounded-xl p-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
            <strong className="text-gray-200">Counting Limitations Note:</strong> Words are delimited by
            whitespace, and sentences are segmented at <code className="text-blue-400">.</code>,{" "}
            <code className="text-blue-400">!</code>, and <code className="text-blue-400">?</code> characters.
            Decimal numbers (e.g., <code className="text-gray-200">3.14</code>) or abbreviations (e.g.,{" "}
            <code className="text-gray-200">Dr.</code>, <code className="text-gray-200">Rs.</code>) may count as extra
            sentence breaks. Reading and speaking durations are illustrative estimates based on 200 WPM and 130 WPM averages.
          </div>
        </section>

        <FormulaVerificationNote
          formulaSummary="Words split trimmed text across consecutive whitespace (\\s+); characters measure exact string length with and without whitespace; reading time assumes 200 WPM and speaking time assumes 130 WPM (rounded up to whole seconds)."
          sourceNote="SEO snippet bars (60-char title, 155-char description) are practical character-count guardrails. All text analysis and case conversion run locally in browser memory."
        />

        <FaqSection items={faqs} />

        {/* Cross Links */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2">Explore More ToolHub Calculators</h2>
          <p className="text-xs text-gray-400 mb-4">
            Switch to academic, financial, tax, or property calculators built with the same browser-only privacy.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/tools/cgpa-to-percentage"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                🎓 CGPA to Percentage Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert CBSE, VTU, JNTU, Mumbai Univ, and SPPU CGPA alongside university SOPs and resumes.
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
                Add or extract GST with instant CGST, SGST, and IGST splits.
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
                Plan Home, Car, Bike, and Personal loan EMIs and schedules.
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
                Convert Guntha, Cent, Acre, Hectare, Ground, and Bigha.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
