"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { parseNumericInput } from "@/lib/validation";
import { formatAdaptiveIn, copyTextSafe, buildWhatsAppShareUrl } from "@/lib/format";
import {
  LAND_UNITS,
  convertLandArea,
  type LandUnit,
} from "@/lib/calculators";
import { trackToolAction } from "@/lib/analytics";
import {
  buildToolShareUrl,
  pickEnumParam,
  pickNumericParam,
  readInitialSearchParams,
  syncBrowserQueryParams,
  type QueryParamMap,
} from "@/lib/urlState";
import RecentToolRecorder from "@/components/RecentToolRecorder";

const LAND_UNIT_KEYS = Object.keys(LAND_UNITS) as LandUnit[];

const UNIT_ORDER: LandUnit[] = [
  "sqft",
  "sqyd",
  "sqm",
  "guntha",
  "cent",
  "acre",
  "hectare",
  "ground",
  "ankanam",
  "kanal",
  "marla",
  "bigha_pucca",
  "bigha_wb",
  "bigha_gj",
  "katha_wb",
];

const QUICK_PRESETS: { label: string; value: string; numValue: number; unit: LandUnit }[] = [
  { label: "1 Acre", value: "1", numValue: 1, unit: "acre" },
  { label: "1 Guntha", value: "1", numValue: 1, unit: "guntha" },
  { label: "10 Cent", value: "10", numValue: 10, unit: "cent" },
  { label: "1,000 sq ft", value: "1,000", numValue: 1000, unit: "sqft" },
  { label: "1 Bigha (Pucca)", value: "1", numValue: 1, unit: "bigha_pucca" },
  { label: "1 Kanal", value: "1", numValue: 1, unit: "kanal" },
];

const REGIONAL_PRESETS: { label: string; value: string; numValue: number; unit: LandUnit }[] = [
  { label: "Maharashtra 7/12 (1 Guntha)", value: "1", numValue: 1, unit: "guntha" },
  { label: "UP Bigha (1 Pucca Bigha)", value: "1", numValue: 1, unit: "bigha_pucca" },
  { label: "WB/Assam (1 Bigha)", value: "1", numValue: 1, unit: "bigha_wb" },
  { label: "Gujarat (1 Vigha)", value: "1", numValue: 1, unit: "bigha_gj" },
  { label: "Kerala/TN (10 Cent)", value: "10", numValue: 10, unit: "cent" },
  { label: "Chennai (1 Ground)", value: "1", numValue: 1, unit: "ground" },
  { label: "Punjab (1 Kanal)", value: "1", numValue: 1, unit: "kanal" },
  { label: "Delhi NCR (100 Gaj)", value: "100", numValue: 100, unit: "sqyd" },
];

export interface LandAreaConverterProps {
  initialUnit?: LandUnit;
  initialValue?: string;
  highlightUnits?: LandUnit[];
}

export default function LandAreaConverter({
  initialUnit = "acre",
  initialValue = "1",
  highlightUnits = [],
}: LandAreaConverterProps) {
  const [prevInitial, setPrevInitial] = useState({ initialUnit, initialValue });
  const [inputValue, setInputValue] = useState<string>(initialValue);
  const [sourceUnit, setSourceUnit] = useState<LandUnit>(initialUnit);
  const [copiedKey, setCopiedKey] = useState<LandUnit | "all" | null>(null);
  const [copyError, setCopyError] = useState<string>("");

  if (prevInitial.initialUnit !== initialUnit || prevInitial.initialValue !== initialValue) {
    setPrevInitial({ initialUnit, initialValue });
    setInputValue(initialValue);
    setSourceUnit(initialUnit);
  }

  const pathname = usePathname();
  const hasHydratedUrlRef = useRef(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        const v = pickNumericParam(sp, "v");
        if (
          v !== null &&
          parseNumericInput(v, {
            label: "Area value",
            required: true,
            allowZero: true,
          }).valid
        ) {
          setInputValue(v);
        }
        const u = pickEnumParam(sp, "u", LAND_UNIT_KEYS);
        if (u !== null) {
          setSourceUnit(u);
        }
      }
      hasHydratedUrlRef.current = true;
    }, 0);

    return () => {
      window.clearTimeout(timerId);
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
    label: "Area value",
    required: false,
    allowZero: true,
  });

  const conversion = parsed.valid ? convertLandArea(parsed.num, sourceUnit) : null;
  const activeError =
    parsed.error || (conversion && !conversion.valid ? conversion.error : "");
  const isConversionValid = Boolean(parsed.valid && conversion && conversion.valid);

  const trimmedInput = inputValue.trim();
  const shareValue =
    isConversionValid && !/^[0-9.,]+$/.test(trimmedInput)
      ? String(parsed.num)
      : trimmedInput;

  const shareParams = useMemo<QueryParamMap>(() => {
    if (!isConversionValid) return {};
    return {
      v: shareValue,
      u: sourceUnit,
    };
  }, [isConversionValid, shareValue, sourceUnit]);

  useEffect(() => {
    if (!hasHydratedUrlRef.current || !isConversionValid) return;
    syncBrowserQueryParams(shareParams);
  }, [isConversionValid, shareParams]);

  const shareUrl = buildToolShareUrl(
    pathname || "/tools/land-area-converter",
    shareParams
  );

  const handleCopyText = async (text: string, key: LandUnit | "all") => {
    clearCopyTimer();
    const res = await copyTextSafe(text);
    if (res.ok) {
      setCopiedKey(key);
      setCopyError("");
      trackToolAction(
        "copy_result",
        "land-area-converter",
        key === "all" ? "all_units" : key
      );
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

  const handleCopyUnit = (unit: LandUnit) => {
    if (!isConversionValid || !conversion) return;
    const def = LAND_UNITS[unit];
    const formatted = formatAdaptiveIn(conversion.results[unit]);
    void handleCopyText(`${formatted} ${def.shortLabel}`, unit);
  };

  const handleCopyAll = () => {
    if (!isConversionValid || !conversion) return;
    const sourceDef = LAND_UNITS[sourceUnit];
    const lines = [
      `Land Area Conversion (${formatAdaptiveIn(parsed.num)} ${sourceDef.shortLabel}):`,
      ...UNIT_ORDER.map(
        (key) => `• ${LAND_UNITS[key].name}: ${formatAdaptiveIn(conversion.results[key])} ${LAND_UNITS[key].shortLabel}`
      ),
      `Calculated via ToolHub (${shareUrl})`,
    ];
    void handleCopyText(lines.join("\n"), "all");
  };

  const handleReset = () => {
    clearCopyTimer();
    setInputValue(initialValue);
    setSourceUnit(initialUnit);
    setCopiedKey(null);
    setCopyError("");
    trackToolAction("tool_reset", "land-area-converter");
  };

  const whatsAppSummaryText = (() => {
    if (!isConversionValid || !conversion) return "";
    const topUnits = Array.from(
      new Set<LandUnit>([
        ...highlightUnits,
        "sqft",
        "sqyd",
        "sqm",
        "guntha",
        "cent",
        "acre",
        "hectare",
      ])
    )
      .filter((u) => u !== sourceUnit)
      .slice(0, 6);

    const sourceDef = LAND_UNITS[sourceUnit];
    return [
      `Land Area Conversion (${formatAdaptiveIn(parsed.num)} ${sourceDef.shortLabel}):`,
      ...topUnits.map(
        (key) =>
          `• ${LAND_UNITS[key].name}: ${formatAdaptiveIn(conversion.results[key])} ${LAND_UNITS[key].shortLabel}`
      ),
      `Calculated via ToolHub (${shareUrl})`,
    ].join("\n");
  })();

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl">
      <RecentToolRecorder slug="land-area-converter" />
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
          Interactive Indian Land Area Converter
        </h2>
        <p className="text-gray-400 text-sm">
          Enter any area value (supports commas like 1,000 or scientific notation) to convert across 15 standard and regional Indian land units.
        </p>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-xs text-gray-400 mr-1">Quick Examples:</span>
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
              onClick={() => {
                setInputValue(preset.value);
                setSourceUnit(preset.unit);
                trackToolAction("apply_preset", "land-area-converter", preset.label);
              }}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                isActive
                  ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                  : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* State / Region Quick Presets */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs text-gray-400 mr-1">State / Region Presets:</span>
        {REGIONAL_PRESETS.map((preset) => {
          const isActive =
            parsed.valid &&
            parsed.num === preset.numValue &&
            sourceUnit === preset.unit;
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setInputValue(preset.value);
                setSourceUnit(preset.unit);
                trackToolAction("apply_preset", "land-area-converter", preset.label);
              }}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                isActive
                  ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                  : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Input Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
        <div>
          <label
            htmlFor="land-area-value"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
          >
            Enter Area Value
          </label>
          <input
            id="land-area-value"
            type="text"
            inputMode="decimal"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g. 1 or 1,000"
            aria-invalid={Boolean(activeError)}
            aria-describedby={activeError ? "land-area-error" : undefined}
            className={`w-full bg-gray-950 border rounded-xl px-4 py-3 text-white font-mono tabular-nums text-lg focus:outline-none focus-visible:ring-2 transition-colors ${
              activeError
                ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
            }`}
          />
        </div>

        <div>
          <label
            htmlFor="land-area-unit"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
          >
            Select Unit
          </label>
          <select
            id="land-area-unit"
            value={sourceUnit}
            onChange={(e) => setSourceUnit(e.target.value as LandUnit)}
            className="w-full bg-gray-950 border border-gray-700 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-xl px-4 py-3 text-white text-base transition-colors"
          >
            {UNIT_ORDER.map((key) => (
              <option key={key} value={key}>
                {LAND_UNITS[key].name} ({LAND_UNITS[key].shortLabel})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Fixed-height validation alert container to prevent CLS */}
      <div className="min-h-[2.75rem] flex items-center mb-3">
        {activeError && (
          <div
            id="land-area-error"
            role="alert"
            className="w-full bg-red-950/60 border border-red-800 text-red-300 text-xs sm:text-sm px-3.5 py-2 rounded-xl"
          >
            {activeError}
          </div>
        )}
      </div>

      {/* Results Grid (15 units = 3x5 desktop grid) */}
      <div
        aria-live="polite"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
      >
        {UNIT_ORDER.map((key) => {
          const def = LAND_UNITS[key];
          const isSource = key === sourceUnit;
          const isHighlighted = !isSource && highlightUnits.includes(key);
          const displayValue =
            isConversionValid && conversion
              ? formatAdaptiveIn(conversion.results[key])
              : "—";
          const isCardCopied = copiedKey === key;

          return (
            <div
              key={key}
              className={`rounded-xl p-4 border transition-colors flex flex-col justify-between ${
                isSource
                  ? "bg-blue-950/40 border-blue-500/80 shadow-md"
                  : isHighlighted
                  ? "bg-emerald-950/25 border-emerald-600/60 shadow-sm hover:border-emerald-500/80"
                  : "bg-gray-950 border-gray-800 hover:border-gray-700"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-gray-200">{def.name}</span>
                  <span className="text-xs font-mono text-gray-400 shrink-0">
                    {def.shortLabel}
                  </span>
                </div>
                <div className="text-xl font-bold font-mono tabular-nums text-white break-all">
                  {displayValue}
                </div>
                <div className="text-xs text-gray-400 mt-1">{def.regionNote}</div>
              </div>

              <div className="mt-3 pt-2 border-t border-gray-800/70 flex items-center justify-between gap-2 min-h-[1.75rem]">
                {isSource ? (
                  <span className="inline-block text-[11px] uppercase font-semibold text-blue-300 bg-blue-900/50 border border-blue-700/50 px-2 py-0.5 rounded tracking-wider">
                    Source Unit
                  </span>
                ) : isHighlighted ? (
                  <span className="inline-block text-[11px] uppercase font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-2 py-0.5 rounded tracking-wider">
                    Key Unit
                  </span>
                ) : (
                  <span aria-hidden="true" />
                )}

                <button
                  type="button"
                  disabled={!isConversionValid}
                  onClick={() => handleCopyUnit(key)}
                  aria-label={`Copy ${def.name} value`}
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

        {/* Pairing 16th slot on 2-column tablet layout for visual symmetry */}
        <div className="hidden sm:flex lg:hidden flex-col justify-center rounded-xl p-4 border border-gray-800/80 bg-gray-950/60">
          <div className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1">
            Regional Tip
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Acre, Hectare, Guntha (1,089 sq ft), and Cent (435.6 sq ft) are standardized across India, while Bigha and Katha vary by state.
          </p>
        </div>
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

      {/* Actions & Local Calculation Footer */}
      <div className="mt-6 pt-5 border-t border-gray-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!isConversionValid}
            onClick={handleCopyAll}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isConversionValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800/60 text-gray-400 cursor-not-allowed"
            }`}
          >
            {copiedKey === "all" ? (
              <>
                <span aria-hidden="true" className="text-green-300">
                  ✓
                </span>{" "}
                All Conversions Copied
              </>
            ) : (
              <>
                <span aria-hidden="true">📋</span> Copy All Conversions
              </>
            )}
          </button>

          {isConversionValid && whatsAppSummaryText ? (
            <a
              href={buildWhatsAppShareUrl(whatsAppSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackToolAction("share_whatsapp", "land-area-converter", sourceUnit)
              }
              aria-label="Share on WhatsApp — land area conversions (opens in new tab)"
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

        <span className="text-xs text-gray-400">
          Calculations run locally in your browser
        </span>
      </div>

      <p className="text-xs text-gray-400 mt-4 leading-relaxed">
        <strong className="text-gray-300">Regional Note:</strong> Standard units like Acre (43,560 sq ft), Guntha (1,089 sq ft), and Cent
        (435.6 sq ft) are fixed fractions across India, whereas <strong className="text-gray-300">Bigha</strong> and{" "}
        <strong className="text-gray-300">Katha</strong> vary by state and district. Check your local state revenue department notification for official deed registrations.
      </p>
    </div>
  );
}
