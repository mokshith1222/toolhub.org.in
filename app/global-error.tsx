"use client";

export default function GlobalError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-lg text-center bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-white mb-3">
            Application Error
          </h1>
          <p className="text-sm text-gray-400 mb-6">
            A critical rendering error occurred. Please reload or try again.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
