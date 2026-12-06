"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CatalogTool } from "@/lib/catalog";
import { getRecentToolSlugs, recordRecentToolSlug } from "@/lib/recentTools";

export interface HomeToolExplorerProps {
  hostedTools: CatalogTool[];
  externalTools: CatalogTool[];
}

type CategoryFilter = "All Tools" | CatalogTool["category"];

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  "All Tools",
  "Property & Land",
  "Travel & Fuel",
  "Finance & Tax",
  "Education & Exams",
  "Writing & Productivity",
];

const BADGE_CLASSES: Record<string, string> = {
  "Popular Utility": "bg-blue-950 text-blue-300 border-blue-800/60",
  "Regional Tool": "bg-purple-950 text-purple-300 border-purple-800/60",
  "New Tool": "bg-blue-950 text-blue-300 border-blue-800/60",
  "Available Now": "bg-green-950 text-green-300 border-green-800/60",
  "Companion App": "bg-cyan-950 text-cyan-300 border-cyan-800/60",
};

export default function HomeToolExplorer({
  hostedTools,
  externalTools,
}: HomeToolExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("All Tools");
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);

  useEffect(() => {
    const syncRecent = () => {
      setRecentSlugs(getRecentToolSlugs());
    };
    const timerId = window.setTimeout(syncRecent, 0);
    window.addEventListener("storage", syncRecent);
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener("storage", syncRecent);
    };
  }, []);

  const allTools = useMemo(
    () => [...hostedTools, ...externalTools],
    [hostedTools, externalTools]
  );

  const toolBySlug = useMemo(
    () => new Map(allTools.map((tool) => [tool.slug, tool])),
    [allTools]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<CategoryFilter, number>();
    counts.set("All Tools", allTools.length);
    for (const tool of allTools) {
      counts.set(tool.category, (counts.get(tool.category) ?? 0) + 1);
    }
    return counts;
  }, [allTools]);

  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((slug) => toolBySlug.get(slug))
        .filter((tool): tool is CatalogTool => Boolean(tool)),
    [recentSlugs, toolBySlug]
  );

  const filteredTools = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const tokens = normalized ? normalized.split(/\s+/) : [];

    return allTools.filter((tool) => {
      if (activeCategory !== "All Tools" && tool.category !== activeCategory) {
        return false;
      }
      if (tokens.length === 0) return true;

      const haystack = [
        tool.name,
        tool.shortName,
        tool.description,
        tool.category,
        tool.slug,
        ...tool.tags,
      ]
        .join(" ")
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [allTools, activeCategory, query]);

  const handleLaunchTool = (slug: string) => {
    recordRecentToolSlug(slug);
    setRecentSlugs(getRecentToolSlugs());
  };

  const resetFilters = () => {
    setQuery("");
    setActiveCategory("All Tools");
  };

  const hasActiveFilter =
    query.trim().length > 0 || activeCategory !== "All Tools";

  return (
    <div className="space-y-4">
      <h2 className="sr-only">Browse Calculators and Converters</h2>

      {/* Live Search & Category Filter Controls */}
      <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <label htmlFor="tool-search" className="sr-only">
              Search calculators
            </label>
            <svg
              className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
              />
            </svg>
            <input
              id="tool-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search calculators: Bigha, Fuel, CGPA, EMI, Age, GST..."
              autoComplete="off"
              className="w-full bg-gray-950 border border-gray-800 hover:border-gray-700 focus:border-blue-500 rounded-xl pl-10 pr-20 py-2.5 text-sm sm:text-base text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Clear
              </button>
            )}
          </div>

          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-2 self-start sm:self-auto bg-gray-950 border border-gray-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-gray-400 whitespace-nowrap tabular-nums"
          >
            <span>
              Showing{" "}
              <strong className="text-white font-semibold">
                {filteredTools.length}
              </strong>{" "}
              {filteredTools.length === 1 ? "utility" : "utilities"}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter calculators by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORY_FILTERS.map((category) => {
            const isSelected = activeCategory === category;
            const count = categoryCounts.get(category) ?? 0;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isSelected
                    ? "bg-blue-600 border-blue-500 text-white"
                    : "bg-gray-950 border-gray-800 text-gray-300 hover:border-gray-700 hover:text-white"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isSelected ? "text-blue-100" : "text-gray-400"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-semibold text-blue-400 hover:text-blue-300 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Reset filter
            </button>
          )}
        </div>
      </div>

      {/* Recently Used Tools Strip */}
      {recentTools.length > 0 && (
        <div
          aria-label="Recently used tools"
          className="bg-gray-900/80 border border-gray-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center gap-2"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mr-1">
            Recently Used Tools
          </span>
          {recentTools.map((tool) =>
            tool.external ? (
              <a
                key={tool.slug}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLaunchTool(tool.slug)}
                className="inline-flex items-center gap-1.5 bg-gray-950 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/60 text-gray-200 hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span aria-hidden="true">{tool.icon}</span>
                <span>{tool.shortName}</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              <Link
                key={tool.slug}
                href={tool.href}
                onClick={() => handleLaunchTool(tool.slug)}
                className="inline-flex items-center gap-1.5 bg-gray-950 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/60 text-gray-200 hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span aria-hidden="true">{tool.icon}</span>
                <span>{tool.shortName}</span>
              </Link>
            )
          )}
        </div>
      )}

      {/* Main Tool Cards Grid or Empty-Search Fallback */}
      {filteredTools.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
          <p className="text-white font-semibold text-base mb-1.5">
            {query.trim()
              ? `No tools matched “${query.trim()}”${
                  activeCategory !== "All Tools"
                    ? ` in ${activeCategory}`
                    : ""
                }.`
              : `No tools matched in ${activeCategory}.`}
          </p>
          <p className="text-gray-400 text-sm mb-5">
            Try searching for Bigha, Fuel, CGPA, EMI, Age, GST, or reset the
            filters to view all utilities.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <article
              key={tool.slug}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-3.5 hover:border-blue-600/50 transition-colors shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-3xl" aria-hidden="true">
                  {tool.icon}
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    BADGE_CLASSES[tool.badge] ??
                    "bg-gray-800 text-gray-300 border-gray-700"
                  }`}
                >
                  {tool.badge}
                </span>
              </div>

              <div>
                <h3 className="text-white font-bold text-base sm:text-lg mb-1.5 leading-snug">
                  {tool.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {tool.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-800 text-gray-300 text-xs px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {tool.external ? (
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleLaunchTool(tool.slug)}
                  className="mt-auto inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span>Open Speedometer →</span>
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                <Link
                  href={tool.href}
                  onClick={() => handleLaunchTool(tool.slug)}
                  className="mt-auto inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Open Tool →
                </Link>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
