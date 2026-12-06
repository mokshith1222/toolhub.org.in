import Link from "next/link";

export default function FormulaVerificationNote({
  formulaSummary,
  sourceNote,
}: {
  formulaSummary: string;
  sourceNote?: string;
}) {
  return (
    <aside
      aria-label="Formula & Verification Note"
      className="mt-8 bg-gray-900/70 border border-gray-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm"
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2 text-blue-400 font-semibold uppercase tracking-wider text-xs">
          <span aria-hidden="true">✓</span>
          <span>Formula &amp; Methodology Verification</span>
          <span className="text-gray-400 font-normal normal-case">• Reviewed by Mokshith Naik</span>
        </div>
        <p className="text-gray-300 leading-relaxed">{formulaSummary}</p>
        {sourceNote && <p className="text-gray-400 text-xs">{sourceNote}</p>}
      </div>
      <Link
        href="/about"
        prefetch={false}
        className="text-xs font-semibold text-blue-400 hover:text-blue-300 underline-offset-4 hover:underline whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        Methodology &amp; About →
      </Link>
    </aside>
  );
}
