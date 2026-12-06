"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { parseNumericInput } from "@/lib/validation";
import { formatAdaptiveIn, copyTextSafe, buildWhatsAppShareUrl } from "@/lib/format";
import {
  SPEED_UNITS,
  convertSpeed,
  type SpeedUnit,
} from "@/lib/calculators";
import {
  buildToolShareUrl,
  pickEnumParam,
  pickNumericParam,
  type QueryParamMap,
  readInitialSearchParams,
  syncBrowserQueryParams,
} from "@/lib/urlState";
import RecentToolRecorder from "@/components/RecentToolRecorder";

const SPEED_UNIT_ORDER: SpeedUnit[] = ["kmh", "mph", "ms", "knot", "fts", "mach"];

const QUICK_PRESETS: {
  label: string;
  val: string;
  numValue: number;
  unit: SpeedUnit;
}[] = [
  { label: "Walking (5 km/h)", val: "5", numValue: 5, unit: "kmh" },
  { label: "City limit (50 km/h)", val: "50", numValue: 50, unit: "kmh" },
  { label: "US Highway (65 mph)", val: "65", numValue: 65, unit: "mph" },
  { label: "India Highway (100 km/h)", val: "100", numValue: 100, unit: "kmh" },
  { label: "Airplane (500 kn)", val: "500", numValue: 500, unit: "knot" },
];

export default function SpeedConverter() {
  const pathname = usePathname();
  const [inputValue, setInputValue] = useState<string>("100");
  const [sourceUnit, setSourceUnit] = useState<SpeedUnit>("kmh");
  const [targetUnit, setTargetUnit] = useState<SpeedUnit>("mph");
  const [copiedKey, setCopiedKey] = useState<SpeedUnit | "summary" | null>(null);
  const [copyError, setCopyError] = useState<string>("");

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasHydratedUrlRef = useRef<boolean>(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        const urlValue = pickNumericParam(sp, "v");
        const urlUnit = pickEnumParam(sp, "u", SPEED_UNIT_ORDER);

        if (urlValue !== null) setInputValue(urlValue);
        if (urlUnit) {
          setSourceUnit(urlUnit);
          if (urlUnit === "mph") {
            setTargetUnit("kmh");
          }
        }
      }
      hasHydratedUrlRef.current = true;
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const clearCopyTimer = () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  };

  const parsed = parseNumericInput(inputValue, {
    label: "Speed value",
    required: false,
    allowZero: true,
  });

  const conversion = parsed.valid ? convertSpeed(parsed.num, sourceUnit) : null;
  const activeError =
    parsed.error || (conversion && !conversion.valid ? conversion.error : "");
  const isConversionValid = Boolean(parsed.valid && conversion && conversion.valid);
  const validSpeedParam = isConversionValid ? inputValue.trim() : undefined;

  const activeUrlParams = useMemo<QueryParamMap>(
    () => ({
      v: validSpeedParam,
      u: sourceUnit,
    }),
    [validSpeedParam, sourceUnit]
  );

  useEffect(() => {
    if (!hasHydratedUrlRef.current) return;
    syncBrowserQueryParams(activeUrlParams);
  }, [activeUrlParams]);

  const shareUrl = buildToolShareUrl(pathname || "/tools/speed-converter", activeUrlParams);

  const handleQuickSelect = (val: string, unit: SpeedUnit) => {
    setInputValue(val);
    setSourceUnit(unit);
    if (unit === targetUnit) {
      setTargetUnit(unit === "kmh" ? "mph" : "kmh");
    }
  };

  const handleSwapUnits = () => {
    setSourceUnit(targetUnit);
    setTargetUnit(sourceUnit);
  };

  const handleCopyText = async (text: string, key: SpeedUnit | "summary") => {
    clearCopyTimer();
    const res = await copyTextSafe(text);
    if (res.ok) {
      setCopiedKey(key);
      setCopyError("");
      copyTimerRef.current = setTimeout(() => {
        setCopiedKey(null);
        copyTimerRef.current = null;
      }, 2200);
    } else {
      setCopiedKey(null);
      setCopyError(res.error ?? "Unable to copy conversion to clipboard.");
      copyTimerRef.current = setTimeout(() => {
        setCopyError("");
        copyTimerRef.current = null;
      }, 5000);
    }
  };

  const handleCopyUnit = (unit: SpeedUnit) => {
    if (!isConversionValid || !conversion) return;
    const def = SPEED_UNITS[unit];
    void handleCopyText(`${formatAdaptiveIn(conversion.results[unit])} ${def.symbol}`, unit);
  };

  const summaryText = (() => {
    if (!isConversionValid || !conversion) return "";
    const sourceUnitDef = SPEED_UNITS[sourceUnit];
    const lines = [
      `Speed Conversion (${formatAdaptiveIn(parsed.num)} ${sourceUnitDef.symbol}):`,
      ...SPEED_UNIT_ORDER.map(
        (u) => `• ${SPEED_UNITS[u].name}: ${formatAdaptiveIn(conversion.results[u])} ${SPEED_UNITS[u].symbol}`
      ),
      `Calculated via ToolHub (${shareUrl})`,
    ];
    return lines.join("\n");
  })();

  const handleCopySummary = () => {
    if (!summaryText) return;
    void handleCopyText(summaryText, "summary");
  };

  const handleReset = () => {
    clearCopyTimer();
    setInputValue("100");
    setSourceUnit("kmh");
    setTargetUnit("mph");
    setCopiedKey(null);
    setCopyError("");
  };

  const sourceDef = SPEED_UNITS[sourceUnit];
  const targetDef = SPEED_UNITS[targetUnit];
  const targetHighlightValue =
    isConversionValid && conversion
      ? formatAdaptiveIn(conversion.results[targetUnit])
      : "—";

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-xl">
      <RecentToolRecorder slug="speed-converter" />
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
          Interactive Speed Converter
        </h2>
        <p className="text-gray-400 text-sm">
          Enter any speed value and choose your source and target units. Conversions update instantly across all standard metrics.
        </p>
      </div>

      {/* Input controls + From/To Swap */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-2 items-start">
        <div className="md:col-span-5">
          <label htmlFor="speed-input" className="block text-sm font-medium text-gray-300 mb-2">
            Enter Speed Value
          </label>
          <input
            id="speed-input"
            type="text"
            inputMode="decimal"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g. 100"
            aria-invalid={Boolean(activeError)}
            aria-describedby={activeError ? "speed-input-error" : undefined}
            className={`w-full bg-gray-950 border text-white text-lg font-mono tabular-nums rounded-xl px-4 py-3 focus:outline-none focus-visible:ring-2 transition-colors ${
              activeError
                ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
            }`}
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="source-unit" className="block text-sm font-medium text-gray-300 mb-2">
            From Unit
          </label>
          <select
            id="source-unit"
            value={sourceUnit}
            onChange={(e) => setSourceUnit(e.target.value as SpeedUnit)}
            className="w-full bg-gray-950 border border-gray-700 text-white rounded-xl px-3 py-3 text-sm sm:text-base focus:outline-none focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
          >
            {SPEED_UNIT_ORDER.map((id) => {
              const u = SPEED_UNITS[id];
              return (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.symbol})
                </option>
              );
            })}
          </select>
        </div>

        <div className="md:col-span-1 flex md:items-end md:justify-center md:pt-7">
          <button
            type="button"
            onClick={handleSwapUnits}
            aria-label={`Swap ${sourceDef.symbol} and ${targetDef.symbol}`}
            title="Swap From and To units"
            className="w-full md:w-11 h-11 inline-flex items-center justify-center rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 hover:text-white font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span aria-hidden="true">⇄</span>
            <span className="md:hidden ml-2 text-xs">Swap Units</span>
          </button>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="target-unit" className="block text-sm font-medium text-gray-300 mb-2">
            To Unit (Highlight)
          </label>
          <select
            id="target-unit"
            value={targetUnit}
            onChange={(e) => setTargetUnit(e.target.value as SpeedUnit)}
            className="w-full bg-gray-950 border border-gray-700 text-white rounded-xl px-3 py-3 text-sm sm:text-base focus:outline-none focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
          >
            {SPEED_UNIT_ORDER.map((id) => {
              const u = SPEED_UNITS[id];
              return (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.symbol})
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Reserved height validation slot to prevent CLS */}
      <div className="min-h-[1.5rem] mb-4">
        {activeError && (
          <p id="speed-input-error" role="alert" className="text-red-400 text-xs">
            {activeError}
          </p>
        )}
      </div>

      {/* From ↔ To Direct Highlight Bar */}
      <div
        aria-live="polite"
        className="mb-6 bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="text-sm text-gray-300 font-mono tabular-nums">
          <span className="text-gray-400 font-sans text-xs uppercase tracking-wider mr-2">
            Direct Conversion:
          </span>
          {isConversionValid ? (
            <>
              <strong className="text-white">
                {formatAdaptiveIn(parsed.num)} {sourceDef.symbol}
              </strong>{" "}
              <span aria-hidden="true" className="text-gray-400 mx-1">
                =
              </span>{" "}
              <strong className="text-blue-400">
                {targetHighlightValue} {targetDef.symbol}
              </strong>
            </>
          ) : (
            <span className="text-gray-400">—</span>
          )}
        </div>
        <span className="text-xs text-gray-400">
          {sourceDef.name} → {targetDef.name}
        </span>
      </div>

      {/* Quick sample chips */}
      <div className="mb-8">
        <span className="text-xs text-gray-400 block mb-2 font-medium uppercase tracking-wider">
          Quick presets:
        </span>
        <div className="flex flex-wrap gap-2">
          {QUICK_PRESETS.map((preset) => {
            const isActive =
              parsed.valid &&
              parsed.num === preset.numValue &&
              sourceUnit === preset.unit;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleQuickSelect(preset.val, preset.unit)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isActive
                    ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                    : "bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-700 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      <div
        aria-live="polite"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {SPEED_UNIT_ORDER.map((id) => {
          const u = SPEED_UNITS[id];
          const isSource = u.id === sourceUnit;
          const isTarget = u.id === targetUnit && targetUnit !== sourceUnit;
          const displayText =
            isConversionValid && conversion
              ? formatAdaptiveIn(conversion.results[u.id])
              : "—";
          const isCardCopied = copiedKey === u.id;

          return (
            <div
              key={u.id}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                isSource
                  ? "bg-blue-950/40 border-blue-500/80 shadow-md"
                  : isTarget
                  ? "bg-emerald-950/25 border-emerald-600/60 shadow-sm"
                  : "bg-gray-950 border-gray-800 hover:border-gray-700"
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-gray-300 mb-1">
                  <span>{u.name}</span>
                  <span className="font-mono font-semibold text-blue-400">{u.symbol}</span>
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-white tracking-tight break-all">
                  {displayText}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-gray-800/70 min-h-[1.75rem] flex items-center justify-between gap-2">
                {isSource ? (
                  <span className="text-xs uppercase font-semibold text-blue-300 tracking-wider">
                    Source Unit
                  </span>
                ) : isTarget ? (
                  <span className="text-xs uppercase font-semibold text-emerald-300 tracking-wider">
                    Target Unit
                  </span>
                ) : (
                  <span aria-hidden="true" />
                )}

                <button
                  type="button"
                  disabled={!isConversionValid}
                  onClick={() => handleCopyUnit(u.id)}
                  aria-label={`Copy ${u.name} value`}
                  className={`text-xs font-medium px-2 py-0.5 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isConversionValid
                      ? isCardCopied
                        ? "bg-green-950/60 border-green-700 text-green-300"
                        : "bg-gray-900 border-gray-700 text-gray-300 hover:text-white hover:border-gray-500"
                      : "bg-gray-900/40 border-gray-800 text-gray-400 cursor-not-allowed opacity-60"
                  }`}
                >
                  {isCardCopied ? "✓ Copied" : "Copy"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Copy Error Banner */}
      {copyError && (
        <div
          role="alert"
          className="mt-4 bg-red-950/60 border border-red-800 text-red-300 text-xs px-3 py-2 rounded-lg"
        >
          {copyError}
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!isConversionValid}
            onClick={handleCopySummary}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isConversionValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800/60 text-gray-400 cursor-not-allowed"
            }`}
          >
            {copiedKey === "summary" ? (
              <>
                <span aria-hidden="true" className="text-green-300">
                  ✓
                </span>{" "}
                Summary Copied
              </>
            ) : (
              <>
                <span aria-hidden="true">📋</span> Copy Summary
              </>
            )}
          </button>

          {isConversionValid && summaryText ? (
            <a
              href={buildWhatsAppShareUrl(summaryText)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp — speed conversion summary (opens in new tab)"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-green-700 hover:bg-green-800 text-white transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
            >
              <span aria-hidden="true">💬</span> Share on WhatsApp
            </a>
          ) : (
            <span className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-gray-800/60 text-gray-400 cursor-not-allowed inline-flex items-center gap-1.5 select-none">
              <span aria-hidden="true">💬</span> Share on WhatsApp
            </span>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-gray-300 hover:text-white bg-gray-800/60 hover:bg-gray-700/80 border border-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Reset
          </button>
        </div>

        <span className="text-xs text-gray-400">Calculated locally in browser</span>
      </div>

      {/* Formula summary */}
      <div className="mt-5 pt-5 border-t border-gray-800 text-xs text-gray-400">
        Reference: 1 km/h = 0.621371 mph | 1 mph = 1.609344 km/h | 1 m/s = 3.6 km/h | Mach 1 = 1,234.8 km/h (fixed 20°C standard)
      </div>
    </div>
  );
}
