"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="inline-block text-xs font-mono uppercase tracking-wider text-red-400 bg-red-950/50 border border-red-800/60 px-3 py-1 rounded-full mb-4">
        Unexpected Error
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
        Something went wrong
      </h1>
      <p className="text-gray-400 text-sm sm:text-base mb-8">
        An unexpected issue occurred while rendering this page. You can retry loading it or return to the tools directory.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={() => retry()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          Try Again
        </button>
        <Link
          href="/tools"
          className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-xl border border-gray-700 transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
