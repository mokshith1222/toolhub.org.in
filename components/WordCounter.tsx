"use client";

import { useEffect, useRef, useState } from "react";
import { analyzeText } from "@/lib/calculators";
import { copyTextSafe, buildWhatsAppShareUrl } from "@/lib/format";
import RecentToolRecorder from "@/components/RecentToolRecorder";

interface LimitTarget {
  id: string;
  label: string;
  limit: number;
  purpose: string;
}

const LIMIT_TARGETS: LimitTarget[] = [
  { id: "meta-title", label: "Google Meta Title", limit: 60, purpose: "SEO snippet headline" },
  { id: "meta-desc", label: "Meta Description", limit: 155, purpose: "Search result summary" },
  { id: "x-post", label: "X / Twitter Post", limit: 280, purpose: "Standard post limit" },
  { id: "linkedin-post", label: "LinkedIn Post", limit: 3000, purpose: "Long-form feed post" },
];

const SAMPLE_TEXT =
  "India's digital public infrastructure has simplified everyday tasks from UPI payments to online land record verification. Whether you are drafting a 250-word UPSC essay, writing an SEO meta description under 155 characters, or polishing a LinkedIn update, keeping track of exact word counts and reading time helps keep your writing crisp and clear.\n\nUse the formatting buttons above to switch between UPPERCASE, lowercase, Title Case, and Sentence case, or clean up extra spaces in one click.";

function formatDurationEstimate(seconds: number): string {
  if (seconds <= 0) return "0 sec";
  if (seconds < 60) return `${seconds} sec`;
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) {
    return `${hrs} hr ${mins} min`;
  }
  return secs > 0 ? `${mins} min ${secs} sec` : `${mins} min`;
}

function toTitleCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^|[\s\u2014\-\(\["']+)([a-z])/g, (_match, sep: string, ch: string) => {
      return `${sep}${ch.toUpperCase()}`;
    });
}

function toSentenceCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^\s*|[.!?]\s+|\n+\s*)([a-z])/g, (_match, prefix: string, ch: string) => {
      return `${prefix}${ch.toUpperCase()}`;
    });
}

function cleanExtraSpaces(input: string): string {
  return input
    .replace(/[^\S\r\n]+/g, " ")
    .replace(/ *\r?\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export default function WordCounter() {
  const [text, setText] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const stats = analyzeText(text);
  const hasText = text.length > 0;

  const applyTransform = (nextText: string, label: string) => {
    setText(nextText);
    setCopyError("");
    setStatusMessage(label);
  };

  const handleLoadSample = () => {
    applyTransform(SAMPLE_TEXT, "Loaded sample text.");
  };

  const handleClear = () => {
    setText("");
    setCopied(false);
    setCopyError("");
    setStatusMessage("Cleared editor text.");
  };

  const handleCopy = async () => {
    if (!hasText) return;
    setCopyError("");
    const res = await copyTextSafe(text);
    if (res.ok) {
      setCopied(true);
      setStatusMessage("Copied text to clipboard.");
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy text.");
    }
  };

  const metricCards = [
    { label: "Words", value: stats.words.toLocaleString("en-IN"), accent: "text-blue-400" },
    { label: "Characters (with spaces)", value: stats.characters.toLocaleString("en-IN"), accent: "text-white" },
    { label: "Characters (no spaces)", value: stats.charactersNoSpaces.toLocaleString("en-IN"), accent: "text-white" },
    { label: "Sentences", value: stats.sentences.toLocaleString("en-IN"), accent: "text-white" },
    { label: "Paragraphs", value: stats.paragraphs.toLocaleString("en-IN"), accent: "text-white" },
    { label: "Lines", value: stats.lines.toLocaleString("en-IN"), accent: "text-white" },
    {
      label: "Reading Time (~200 WPM)",
      value: formatDurationEstimate(stats.readingSeconds),
      accent: "text-green-400",
    },
    {
      label: "Speaking Time (~130 WPM)",
      value: formatDurationEstimate(stats.speakingSeconds),
      accent: "text-yellow-300",
    },
  ];

  const statsSummaryText = hasText
    ? [
        "Word & Character Count Summary:",
        `• Words: ${stats.words.toLocaleString("en-IN")}`,
        `• Characters (with spaces): ${stats.characters.toLocaleString("en-IN")}`,
        `• Characters (no spaces): ${stats.charactersNoSpaces.toLocaleString("en-IN")}`,
        `• Sentences: ${stats.sentences.toLocaleString("en-IN")}`,
        `• Paragraphs: ${stats.paragraphs.toLocaleString("en-IN")}`,
        `• Reading Time (~200 WPM): ${formatDurationEstimate(stats.readingSeconds)}`,
        `• Speaking Time (~130 WPM): ${formatDurationEstimate(stats.speakingSeconds)}`,
        "Calculated via ToolHub (https://toolhub.org.in/tools/word-character-counter)",
      ].join("\n")
    : "";

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <RecentToolRecorder slug="word-character-counter" />
      {/* Live Counts Grid */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
        aria-live="polite"
        aria-label="Live text analysis counts"
      >
        {metricCards.map((card) => (
          <div
            key={card.label}
            className="bg-gray-950 border border-gray-800 rounded-xl p-3.5"
          >
            <div className="text-xs text-gray-400 mb-1">{card.label}</div>
            <div className={`text-xl sm:text-2xl font-bold font-mono tabular-nums ${card.accent}`}>
              {card.value}
            </div>
          </div>
        ))}
      </div>

      {/* Case & Cleanup Toolbar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="word-counter-input" className="text-sm font-semibold text-gray-200">
          Enter or Paste Your Text
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLoadSample}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-800 hover:bg-gray-700 text-blue-300 border border-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Load Sample Text
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!hasText}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              hasText
                ? "bg-gray-800 hover:bg-gray-700 text-gray-200 border-gray-700"
                : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
            }`}
          >
            Clear
          </button>
        </div>
      </div>

      {/* Textarea */}
      <div className="mb-4">
        <textarea
          id="word-counter-input"
          rows={9}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setCopyError("");
            setStatusMessage("");
          }}
          aria-describedby="word-counter-hint"
          placeholder="Type or paste an essay, article, SEO meta tag, or social media draft here..."
          className="w-full bg-gray-950 border border-gray-700 focus:border-blue-500 rounded-xl p-4 text-gray-100 placeholder-gray-400 text-sm sm:text-base leading-relaxed resize-y focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
        />
        <p id="word-counter-hint" className="text-xs text-gray-400 mt-1.5">
          All counting and case transformations run locally in your browser. Nothing is uploaded or stored.
        </p>
      </div>

      {/* Formatting & Copy Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-gray-800">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Text formatting actions">
          <button
            type="button"
            disabled={!hasText}
            onClick={() => applyTransform(text.toUpperCase(), "Converted text to UPPERCASE.")}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              hasText
                ? "bg-gray-950 hover:bg-gray-800 text-gray-200 border-gray-700"
                : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
            }`}
          >
            UPPERCASE
          </button>
          <button
            type="button"
            disabled={!hasText}
            onClick={() => applyTransform(text.toLowerCase(), "Converted text to lowercase.")}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              hasText
                ? "bg-gray-950 hover:bg-gray-800 text-gray-200 border-gray-700"
                : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
            }`}
          >
            lowercase
          </button>
          <button
            type="button"
            disabled={!hasText}
            onClick={() => applyTransform(toTitleCase(text), "Converted text to Title Case.")}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              hasText
                ? "bg-gray-950 hover:bg-gray-800 text-gray-200 border-gray-700"
                : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
            }`}
          >
            Title Case
          </button>
          <button
            type="button"
            disabled={!hasText}
            onClick={() => applyTransform(toSentenceCase(text), "Converted text to Sentence case.")}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              hasText
                ? "bg-gray-950 hover:bg-gray-800 text-gray-200 border-gray-700"
                : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
            }`}
          >
            Sentence case
          </button>
          <button
            type="button"
            disabled={!hasText}
            onClick={() => applyTransform(cleanExtraSpaces(text), "Removed extra spaces.")}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              hasText
                ? "bg-gray-950 hover:bg-gray-800 text-gray-200 border-gray-700"
                : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
            }`}
          >
            Remove Extra Spaces
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!hasText}
            onClick={handleCopy}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              hasText
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed"
            }`}
          >
            {copied ? "✓ Copied Text" : "📋 Copy Text"}
          </button>

          {hasText && statsSummaryText ? (
            <a
              href={buildWhatsAppShareUrl(statsSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp — word and character count summary (opens in new tab)"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-green-700 hover:bg-green-800 text-white transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
            >
              <span aria-hidden="true">💬</span> Share on WhatsApp
            </a>
          ) : (
            <span className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed inline-flex items-center gap-1.5 select-none">
              <span aria-hidden="true">💬</span> Share on WhatsApp
            </span>
          )}
        </div>
      </div>

      {copyError && (
        <div
          role="alert"
          className="mb-5 bg-red-950/60 border border-red-700 text-red-300 text-xs sm:text-sm px-4 py-3 rounded-xl"
        >
          {copyError}
        </div>
      )}

      <div aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {/* SEO & Social Character Limit Progress Bars */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            SEO &amp; Social Character Limit Checks
          </h2>
          <span className="text-xs text-gray-400 tabular-nums">
            Current length: <strong className="text-gray-200">{stats.characters.toLocaleString("en-IN")}</strong> chars
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LIMIT_TARGETS.map((target) => {
            const pct = Math.min(100, Math.round((stats.characters / target.limit) * 100));
            const diff = target.limit - stats.characters;
            const isOver = diff < 0;
            const isNear = !isOver && stats.characters > 0 && stats.characters >= target.limit * 0.85;

            const barColor = isOver
              ? "bg-red-500"
              : isNear
                ? "bg-yellow-400"
                : "bg-blue-500";

            const badgeClass = isOver
              ? "text-red-300 bg-red-950/70 border-red-800"
              : isNear
                ? "text-yellow-300 bg-yellow-950/60 border-yellow-800"
                : "text-gray-300 bg-gray-900 border-gray-800";

            const statusLabel = isOver
              ? `Over by ${Math.abs(diff).toLocaleString("en-IN")}`
              : `${diff.toLocaleString("en-IN")} left`;

            return (
              <div
                key={target.id}
                className="bg-gray-950 border border-gray-800 rounded-xl p-4"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div>
                    <div className="text-xs font-semibold text-white">{target.label}</div>
                    <div className="text-[11px] text-gray-400">{target.purpose}</div>
                  </div>
                  <span
                    className={`text-[11px] font-mono tabular-nums px-2 py-0.5 rounded border ${badgeClass}`}
                  >
                    {stats.characters.toLocaleString("en-IN")} / {target.limit.toLocaleString("en-IN")} ({statusLabel})
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`${target.label} limit (${target.limit} characters)`}
                  aria-valuenow={stats.characters}
                  aria-valuemin={0}
                  aria-valuemax={target.limit}
                  className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mt-2"
                >
                  <div
                    className={`h-full transition-all duration-150 ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
