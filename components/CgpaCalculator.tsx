"use client";

import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import RecentToolRecorder from "@/components/RecentToolRecorder";
import { trackToolAction } from "@/lib/analytics";
import {
  calculateMarksPercentage,
  CGPA_SCHEMES,
  type CgpaSchemeId,
  convertCgpaToPercentage,
  convertPercentageToCgpa,
} from "@/lib/calculators";
import { buildWhatsAppShareUrl, copyTextSafe } from "@/lib/format";
import {
  buildToolShareUrl,
  pickEnumParam,
  pickNumericParam,
  type QueryParamMap,
  readInitialSearchParams,
  syncBrowserQueryParams,
} from "@/lib/urlState";
import { parseNumericInput } from "@/lib/validation";

type CalculatorTab = "cgpa" | "reverse" | "marks";

const TAB_IDS: readonly CalculatorTab[] = ["cgpa", "reverse", "marks"];

const TAB_ORDER: { id: CalculatorTab; label: string }[] = [
  { id: "cgpa", label: "CGPA → Percentage" },
  { id: "reverse", label: "Percentage → CGPA" },
  { id: "marks", label: "Marks → Percentage" },
];

const SCHEME_ORDER: CgpaSchemeId[] = [
  "cbse",
  "vtu_cbcs",
  "vtu_2021",
  "jntu",
  "mumbai_cbcs",
  "sppu",
  "direct_10",
];

const QUICK_SCHEME_CHIPS: { id: CgpaSchemeId; label: string }[] = [
  { id: "cbse", label: "CBSE ×9.5" },
  { id: "vtu_cbcs", label: "VTU CBCS" },
  { id: "vtu_2021", label: "VTU 2021" },
  { id: "jntu", label: "JNTU" },
  { id: "mumbai_cbcs", label: "Mumbai Univ" },
  { id: "sppu", label: "SPPU ×8.8" },
  { id: "direct_10", label: "Anna / 10×" },
];

const MARKS_TOTAL_PRESETS = ["100", "500", "600", "1000"] as const;

const DEFAULT_SCHEME: CgpaSchemeId = "cbse";
const DEFAULT_CGPA = "8.5";
const DEFAULT_PCT = "80";
const DEFAULT_OBTAINED = "438";
const DEFAULT_TOTAL = "500";

export interface CgpaCalculatorProps {
  initialSchemeId?: CgpaSchemeId;
}

function getIndicativeClassBand(pct: number): string {
  if (pct >= 75) return "First Class with Distinction (≥ 75%)";
  if (pct >= 60) return "First Class / Division (60% – 74.99%)";
  if (pct >= 50) return "Second Class / Division (50% – 59.99%)";
  if (pct >= 40) return "Pass / Third Class (40% – 49.99%)";
  return "Below 40% (Check university pass rules)";
}

export default function CgpaCalculator({
  initialSchemeId = DEFAULT_SCHEME,
}: CgpaCalculatorProps) {
  const pathname = usePathname();
  const [prevInitialScheme, setPrevInitialScheme] =
    useState<CgpaSchemeId>(initialSchemeId);
  const [activeTab, setActiveTab] = useState<CalculatorTab>("cgpa");
  const [schemeId, setSchemeId] = useState<CgpaSchemeId>(initialSchemeId);
  const [cgpaInput, setCgpaInput] = useState<string>(DEFAULT_CGPA);
  const [pctInput, setPctInput] = useState<string>(DEFAULT_PCT);
  const [obtainedInput, setObtainedInput] = useState<string>(DEFAULT_OBTAINED);
  const [totalInput, setTotalInput] = useState<string>(DEFAULT_TOTAL);
  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string>("");
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tabRefs = useRef<Partial<Record<CalculatorTab, HTMLButtonElement | null>>>({});
  const hasHydratedUrlRef = useRef<boolean>(false);

  if (prevInitialScheme !== initialSchemeId) {
    setPrevInitialScheme(initialSchemeId);
    setSchemeId(initialSchemeId);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        const urlTab = pickEnumParam(sp, "tab", TAB_IDS);
        const urlScheme = pickEnumParam(sp, "s", SCHEME_ORDER);
        const urlCgpa = pickNumericParam(sp, "v");
        const urlPct = pickNumericParam(sp, "p");
        const urlObtained = pickNumericParam(sp, "o");
        const urlTotal = pickNumericParam(sp, "t");

        if (urlTab) setActiveTab(urlTab);
        if (urlScheme) setSchemeId(urlScheme);
        if (urlCgpa !== null) setCgpaInput(urlCgpa);
        if (urlPct !== null) setPctInput(urlPct);
        if (urlObtained !== null) setObtainedInput(urlObtained);
        if (urlTotal !== null) setTotalInput(urlTotal);
      }
      hasHydratedUrlRef.current = true;
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeScheme = CGPA_SCHEMES[schemeId];

  // Tab 1: CGPA -> Percentage validation & calculation
  const cgpaParsed = parseNumericInput(cgpaInput, {
    label: "CGPA",
    required: true,
    allowZero: true,
    min: 0,
    max: activeScheme.maxCgpa,
  });

  const cgpaResult = cgpaParsed.valid
    ? convertCgpaToPercentage(cgpaParsed.num, schemeId)
    : null;

  const cgpaError =
    cgpaParsed.error || (cgpaResult && !cgpaResult.valid ? cgpaResult.error : "");
  const isCgpaValid = Boolean(cgpaParsed.valid && cgpaResult && cgpaResult.valid);

  // Tab 2: Percentage -> CGPA validation & calculation
  const pctParsed = parseNumericInput(pctInput, {
    label: "Percentage",
    required: true,
    allowZero: true,
    min: 0,
    max: 100,
  });

  const reverseResult = pctParsed.valid
    ? convertPercentageToCgpa(pctParsed.num, schemeId)
    : null;

  const pctError =
    pctParsed.error ||
    (reverseResult && !reverseResult.valid ? reverseResult.error : "");
  const isReverseValid = Boolean(
    pctParsed.valid && reverseResult && reverseResult.valid
  );

  // Tab 3: Marks -> Percentage validation & calculation
  const obtainedParsed = parseNumericInput(obtainedInput, {
    label: "Obtained Marks",
    required: true,
    allowZero: true,
    min: 0,
  });

  const totalParsed = parseNumericInput(totalInput, {
    label: "Total Marks",
    required: true,
    allowZero: false,
    min: 0,
  });

  const marksResult =
    obtainedParsed.valid && totalParsed.valid
      ? calculateMarksPercentage(obtainedParsed.num, totalParsed.num)
      : null;

  const marksCalcError = marksResult && !marksResult.valid ? marksResult.error : "";
  const isMarksValid = Boolean(marksResult && marksResult.valid);

  const isCurrentResultValid =
    activeTab === "cgpa"
      ? isCgpaValid
      : activeTab === "reverse"
        ? isReverseValid
        : isMarksValid;

  const activePercentage =
    activeTab === "cgpa"
      ? isCgpaValid && cgpaResult
        ? cgpaResult.percentage
        : null
      : activeTab === "reverse"
        ? isReverseValid
          ? pctParsed.num
          : null
        : isMarksValid && marksResult
          ? marksResult.percentage
          : null;

  const validCgpaParam = isCgpaValid ? cgpaInput.trim() : undefined;
  const validPctParam = isReverseValid ? pctInput.trim() : undefined;
  const validObtainedParam = obtainedParsed.valid ? obtainedInput.trim() : undefined;
  const validTotalParam = totalParsed.valid ? totalInput.trim() : undefined;

  const activeUrlParams = useMemo<QueryParamMap>(() => {
    if (activeTab === "cgpa") {
      return { tab: "cgpa", s: schemeId, v: validCgpaParam };
    }
    if (activeTab === "reverse") {
      return { tab: "reverse", s: schemeId, p: validPctParam };
    }
    return { tab: "marks", o: validObtainedParam, t: validTotalParam };
  }, [activeTab, schemeId, validCgpaParam, validPctParam, validObtainedParam, validTotalParam]);

  useEffect(() => {
    if (!hasHydratedUrlRef.current) return;
    syncBrowserQueryParams(activeUrlParams);
  }, [activeUrlParams]);

  const shareUrl = buildToolShareUrl(
    pathname || "/tools/cgpa-to-percentage",
    activeUrlParams
  );

  const handleTabSwitch = (nextTab: CalculatorTab) => {
    setActiveTab(nextTab);
    setCopied(false);
    setCopyError("");
  };

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % TAB_ORDER.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = TAB_ORDER.length - 1;
    }

    if (nextIndex !== -1) {
      e.preventDefault();
      const nextTab = TAB_ORDER[nextIndex];
      if (nextTab) {
        handleTabSwitch(nextTab.id);
        tabRefs.current[nextTab.id]?.focus();
      }
    }
  };

  const handleReset = () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setCopied(false);
    setCopyError("");
    if (activeTab === "cgpa") {
      setSchemeId(initialSchemeId);
      setCgpaInput(DEFAULT_CGPA);
    } else if (activeTab === "reverse") {
      setSchemeId(initialSchemeId);
      setPctInput(DEFAULT_PCT);
    } else {
      setObtainedInput(DEFAULT_OBTAINED);
      setTotalInput(DEFAULT_TOTAL);
    }
    trackToolAction("tool_reset", "cgpa-to-percentage", activeTab);
  };

  const buildResultSummary = (): string => {
    if (activeTab === "cgpa" && isCgpaValid && cgpaResult) {
      return `CGPA to Percentage Result (${activeScheme.name}):
• CGPA Entered: ${cgpaParsed.num} / ${activeScheme.maxCgpa}
• Formula Applied: ${cgpaResult.formulaLabel}
• Equivalent Percentage: ${cgpaResult.percentage.toFixed(2)}%
• Indicative Band: ${getIndicativeClassBand(cgpaResult.percentage)}
Calculated via ToolHub (${shareUrl})`;
    }
    if (activeTab === "reverse" && isReverseValid && reverseResult) {
      return `Percentage to CGPA Result (${activeScheme.name}):
• Percentage Entered: ${pctParsed.num}%
• Formula Applied: CGPA = ${reverseResult.formulaLabel}
• Equivalent CGPA: ${reverseResult.cgpa.toFixed(2)} / ${activeScheme.maxCgpa}
• Indicative Band: ${getIndicativeClassBand(pctParsed.num)}
Calculated via ToolHub (${shareUrl})`;
    }
    if (activeTab === "marks" && isMarksValid && marksResult) {
      return `Marks to Percentage Result:
• Obtained Marks: ${obtainedParsed.num.toLocaleString("en-IN")} / ${totalParsed.num.toLocaleString("en-IN")}
• Percentage: ${marksResult.percentage.toFixed(2)}%
• Indicative Band: ${getIndicativeClassBand(marksResult.percentage)}
Calculated via ToolHub (${shareUrl})`;
    }
    return "";
  };

  const summaryText = buildResultSummary();
  const whatsAppUrl = summaryText ? buildWhatsAppShareUrl(summaryText) : "";

  const handleCopy = async () => {
    if (!summaryText) return;
    setCopyError("");
    const res = await copyTextSafe(summaryText);
    if (res.ok) {
      setCopied(true);
      trackToolAction("copy_result", "cgpa-to-percentage", activeTab);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy result to clipboard.");
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <RecentToolRecorder slug="cgpa-to-percentage" />

      {/* Mode Switcher */}
      <div className="mb-6">
        <span
          id="cgpa-mode-label"
          className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
        >
          Conversion Mode
        </span>
        <div
          role="tablist"
          aria-labelledby="cgpa-mode-label"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 bg-gray-950 border border-gray-800 rounded-xl"
        >
          {TAB_ORDER.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`cgpa-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="cgpa-calculator-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleTabSwitch(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isSelected
                    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                    : "text-gray-300 hover:text-white hover:bg-gray-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="cgpa-calculator-panel"
        role="tabpanel"
        aria-labelledby={`cgpa-tab-${activeTab}`}
      >
        {activeTab !== "marks" ? (
          <>
            {/* Quick University / Board Presets */}
            <div className="mb-6">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Quick Board &amp; University Presets
              </span>
              <div className="flex flex-wrap gap-2">
                {QUICK_SCHEME_CHIPS.map((chip) => {
                  const isActive = schemeId === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSchemeId(chip.id);
                        setCopyError("");
                        trackToolAction("apply_preset", "cgpa-to-percentage", chip.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        isActive
                          ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                          : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scheme Select + CGPA / Percentage Input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label
                  htmlFor="cgpa-scheme"
                  className="block text-sm font-medium text-gray-200 mb-1.5"
                >
                  University / Board Grading Scale
                </label>
                <select
                  id="cgpa-scheme"
                  value={schemeId}
                  onChange={(e) => {
                    setSchemeId(e.target.value as CgpaSchemeId);
                    setCopyError("");
                  }}
                  aria-describedby="cgpa-scheme-hint"
                  className="w-full bg-gray-950 border border-gray-700 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-xl px-4 py-2.5 text-white text-sm sm:text-base transition-colors"
                >
                  {SCHEME_ORDER.map((id) => {
                    const s = CGPA_SCHEMES[id];
                    return (
                      <option key={id} value={id}>
                        {s.name} (
                        {activeTab === "reverse"
                          ? `CGPA = ${s.inverseFormulaLabel}`
                          : s.formulaLabel}
                        )
                      </option>
                    );
                  })}
                </select>
                <p id="cgpa-scheme-hint" className="text-xs text-gray-400 mt-1.5">
                  {activeScheme.note}
                </p>
              </div>

              {activeTab === "cgpa" ? (
                <div>
                  <label
                    htmlFor="cgpa-value"
                    className="block text-sm font-medium text-gray-200 mb-1.5"
                  >
                    Enter Your CGPA (10-Point Scale)
                  </label>
                  <div className="relative">
                    <input
                      id="cgpa-value"
                      type="text"
                      inputMode="decimal"
                      value={cgpaInput}
                      onChange={(e) => setCgpaInput(e.target.value)}
                      placeholder="e.g. 8.5"
                      aria-invalid={Boolean(cgpaError)}
                      aria-describedby={cgpaError ? "cgpa-value-error" : "cgpa-value-hint"}
                      className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-16 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                        cgpaError
                          ? "border-red-500 focus:border-red-500"
                          : "border-gray-700 focus:border-blue-500"
                      }`}
                    />
                    <span className="absolute right-3.5 top-3 text-xs font-mono text-gray-400 tabular-nums">
                      / {activeScheme.maxCgpa}
                    </span>
                  </div>
                  {cgpaError ? (
                    <p id="cgpa-value-error" role="alert" className="text-red-400 text-xs mt-1.5">
                      {cgpaError}
                    </p>
                  ) : (
                    <p id="cgpa-value-hint" className="text-xs text-gray-400 mt-1.5 tabular-nums">
                      Valid CGPA range for {activeScheme.name}: {activeScheme.minCgpa} to{" "}
                      {activeScheme.maxCgpa}.
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="pct-value"
                    className="block text-sm font-medium text-gray-200 mb-1.5"
                  >
                    Enter Your Percentage (%)
                  </label>
                  <div className="relative">
                    <input
                      id="pct-value"
                      type="text"
                      inputMode="decimal"
                      value={pctInput}
                      onChange={(e) => setPctInput(e.target.value)}
                      placeholder="e.g. 80"
                      aria-invalid={Boolean(pctError)}
                      aria-describedby={pctError ? "pct-value-error" : "pct-value-hint"}
                      className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-12 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                        pctError
                          ? "border-red-500 focus:border-red-500"
                          : "border-gray-700 focus:border-blue-500"
                      }`}
                    />
                    <span className="absolute right-3.5 top-3 text-sm font-mono text-gray-400 tabular-nums">
                      %
                    </span>
                  </div>
                  {pctError ? (
                    <p id="pct-value-error" role="alert" className="text-red-400 text-xs mt-1.5">
                      {pctError}
                    </p>
                  ) : (
                    <p id="pct-value-hint" className="text-xs text-gray-400 mt-1.5 tabular-nums">
                      Valid percentage range for {activeScheme.name}: {activeScheme.minPct}% to{" "}
                      {activeScheme.maxPct}%.
                    </p>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Quick Total Marks Presets */}
            <div className="mb-6">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Quick Maximum Marks Presets
              </span>
              <div className="flex flex-wrap gap-2">
                {MARKS_TOTAL_PRESETS.map((presetTotal) => {
                  const isActive = totalInput.trim() === presetTotal;
                  return (
                    <button
                      key={presetTotal}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setTotalInput(presetTotal);
                        trackToolAction(
                          "apply_preset",
                          "cgpa-to-percentage",
                          `marks_${presetTotal}`
                        );
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono tabular-nums font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        isActive
                          ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white"
                          : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                      }`}
                    >
                      Out of {presetTotal}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Marks Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label
                  htmlFor="marks-obtained"
                  className="block text-sm font-medium text-gray-200 mb-1.5"
                >
                  Obtained Marks
                </label>
                <input
                  id="marks-obtained"
                  type="text"
                  inputMode="decimal"
                  value={obtainedInput}
                  onChange={(e) => setObtainedInput(e.target.value)}
                  placeholder="e.g. 438"
                  aria-invalid={Boolean(obtainedParsed.error)}
                  aria-describedby={
                    obtainedParsed.error ? "marks-obtained-error" : "marks-obtained-hint"
                  }
                  className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                    obtainedParsed.error
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-700 focus:border-blue-500"
                  }`}
                />
                {obtainedParsed.error ? (
                  <p id="marks-obtained-error" role="alert" className="text-red-400 text-xs mt-1.5">
                    {obtainedParsed.error}
                  </p>
                ) : (
                  <p id="marks-obtained-hint" className="text-xs text-gray-400 mt-1.5">
                    Enter total marks scored across all subjects or semesters.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="marks-total"
                  className="block text-sm font-medium text-gray-200 mb-1.5"
                >
                  Total / Maximum Marks
                </label>
                <input
                  id="marks-total"
                  type="text"
                  inputMode="decimal"
                  value={totalInput}
                  onChange={(e) => setTotalInput(e.target.value)}
                  placeholder="e.g. 500"
                  aria-invalid={Boolean(totalParsed.error)}
                  aria-describedby={totalParsed.error ? "marks-total-error" : "marks-total-hint"}
                  className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                    totalParsed.error
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-700 focus:border-blue-500"
                  }`}
                />
                {totalParsed.error ? (
                  <p id="marks-total-error" role="alert" className="text-red-400 text-xs mt-1.5">
                    {totalParsed.error}
                  </p>
                ) : (
                  <p id="marks-total-hint" className="text-xs text-gray-400 mt-1.5">
                    Must be greater than 0 (e.g. 500 for 5 CBSE/HSC subjects).
                  </p>
                )}
              </div>
            </div>

            {marksCalcError && (
              <div
                role="alert"
                className="mb-6 bg-red-950/60 border border-red-700 text-red-300 text-sm px-4 py-3 rounded-xl"
              >
                {marksCalcError}
              </div>
            )}
          </>
        )}

        {/* Live Output Panel */}
        <div
          aria-live="polite"
          className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span className="text-xs uppercase tracking-wider text-gray-400">
              {activeTab === "cgpa"
                ? "Equivalent Percentage"
                : activeTab === "reverse"
                  ? "Equivalent CGPA"
                  : "Calculated Marks Percentage"}
            </span>
            {activeTab === "cgpa" ? (
              <span className="text-xs font-mono tabular-nums text-blue-400">
                Formula: {activeScheme.formulaLabel}
              </span>
            ) : activeTab === "reverse" ? (
              <span className="text-xs font-mono tabular-nums text-blue-400">
                Formula: CGPA = {activeScheme.inverseFormulaLabel}
              </span>
            ) : (
              isMarksValid && (
                <span className="text-xs font-mono tabular-nums text-blue-400">
                  ({obtainedParsed.num.toLocaleString("en-IN")} ÷{" "}
                  {totalParsed.num.toLocaleString("en-IN")}) × 100
                </span>
              )
            )}
          </div>

          <div className="text-4xl sm:text-5xl font-extrabold text-blue-400 font-mono tabular-nums mb-4">
            {activeTab === "reverse" ? (
              isReverseValid && reverseResult ? (
                <>
                  {reverseResult.cgpa.toFixed(2)}
                  <span className="text-xl sm:text-2xl font-semibold text-gray-400 ml-1.5">
                    / {activeScheme.maxCgpa} CGPA
                  </span>
                </>
              ) : (
                "—"
              )
            ) : activePercentage !== null ? (
              `${activePercentage.toFixed(2)}%`
            ) : (
              "—"
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-800">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
              <span className="block text-xs text-gray-400 mb-0.5">
                {activeTab !== "marks" ? "Selected Grading Formula" : "Marks Ratio"}
              </span>
              <span className="text-sm sm:text-base font-semibold text-white tabular-nums">
                {activeTab === "cgpa"
                  ? activeScheme.name
                  : activeTab === "reverse"
                    ? `${activeScheme.name} (CGPA = ${activeScheme.inverseFormulaLabel})`
                    : isMarksValid
                      ? `${obtainedParsed.num.toLocaleString("en-IN")} / ${totalParsed.num.toLocaleString("en-IN")} marks`
                      : "—"}
              </span>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
              <span className="block text-xs text-gray-400 mb-0.5">
                Indicative Class / Division Context
              </span>
              <span className="text-sm sm:text-base font-semibold text-green-400 tabular-nums">
                {activePercentage !== null ? getIndicativeClassBand(activePercentage) : "—"}
              </span>
            </div>
          </div>

          {activeTab === "marks" &&
            isMarksValid &&
            obtainedParsed.num > totalParsed.num && (
              <p className="mt-3 text-xs text-yellow-300 bg-yellow-950/30 border border-yellow-800/50 rounded-lg px-3 py-2">
                Note: Obtained marks exceed total marks, resulting in a score above 100%.
              </p>
            )}

          <p className="mt-3 text-xs text-gray-400 leading-relaxed">
            <strong className="text-gray-300">Division &amp; Grade Equivalence Context:</strong>{" "}
            Class/division bands shown above follow common Indian university norms and are
            illustrative only. Always verify official degree classification, credit weighting,
            and rounding rules on your university marksheet or ordinance before submitting
            academic or job applications.
          </p>
        </div>
      </div>

      {copyError && (
        <div
          role="alert"
          className="mb-4 bg-red-950/60 border border-red-700 text-red-300 text-xs sm:text-sm px-4 py-3 rounded-xl"
        >
          {copyError}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!isCurrentResultValid}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isCurrentResultValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed"
            }`}
          >
            {copied ? "✓ Copied Result" : "📋 Copy Result"}
          </button>

          {isCurrentResultValid && whatsAppUrl ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackToolAction("share_whatsapp", "cgpa-to-percentage", activeTab)
              }
              aria-label="Share on WhatsApp — CGPA conversion result (opens in new tab)"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-green-700 hover:bg-green-800 text-white transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Share on WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed"
            >
              Share on WhatsApp
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-gray-200 hover:text-white bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Reset
          </button>

          {copied && (
            <span role="status" className="text-xs text-green-300 font-medium">
              Result copied to clipboard.
            </span>
          )}
        </div>

        <span className="text-xs text-gray-400">Calculated locally in browser</span>
      </div>
    </div>
  );
}
