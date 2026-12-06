import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description: "The requested page could not be found on ToolHub.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="inline-block text-xs font-mono uppercase tracking-wider text-blue-400 bg-blue-950/50 border border-blue-800/60 px-3 py-1 rounded-full mb-4">
        Error 404
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
        Page Not Found
      </h1>
      <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
        The link you followed may be outdated or mistyped. Explore our free browser calculators and guides below.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          Go to Homepage
        </Link>
        <Link
          href="/tools"
          className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-xl border border-gray-700 transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          Browse All Tools
        </Link>
        <Link
          href="/guides"
          className="bg-gray-900 hover:bg-gray-800 text-gray-200 font-semibold px-6 py-3 rounded-xl border border-gray-800 transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          Read Guides
        </Link>
      </div>
    </div>
  );
}
