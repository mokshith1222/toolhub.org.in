"use client";

import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  calculateGst,
  type GstMode,
  type GstSupplyType,
} from "@/lib/calculators";
import { copyTextSafe, formatInr2, buildWhatsAppShareUrl } from "@/lib/format";
import { parseNumericInput } from "@/lib/validation";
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

const GST_SLABS = ["0.25", "3", "5", "12", "18", "28"] as const;
const GST_MODES: readonly GstMode[] = ["exclusive", "inclusive"];
const GST_SUPPLY_TYPES: readonly GstSupplyType[] = ["intra", "inter"];

const DEFAULT_AMOUNT = "10000";
const DEFAULT_RATE = "18";

export default function GstCalculator() {
  const [mode, setMode] = useState<GstMode>("exclusive");
  const [supplyType, setSupplyType] = useState<GstSupplyType>("intra");
  const [amountInput, setAmountInput] = useState<string>(DEFAULT_AMOUNT);
  const [rateInput, setRateInput] = useState<string>(DEFAULT_RATE);
  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string>("");
  const pathname = usePathname();
  const hasHydratedUrlRef = useRef(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        const a = pickNumericParam(sp, "a");
        if (
          a !== null &&
          parseNumericInput(a, {
            label: "Amount",
            required: true,
            allowZero: true,
            min: 0,
          }).valid
        ) {
          setAmountInput(a);
        }

        const r = pickNumericParam(sp, "r");
        if (
          r !== null &&
          parseNumericInput(r, {
            label: "GST Rate",
            required: true,
            allowZero: true,
            min: 0,
            max: 1000,
          }).valid
        ) {
          setRateInput(r);
        }

        const parsedMode = pickEnumParam(sp, "mode", GST_MODES);
        if (parsedMode !== null) {
          setMode(parsedMode);
        }

        const parsedSup = pickEnumParam(sp, "sup", GST_SUPPLY_TYPES);
        if (parsedSup !== null) {
          setSupplyType(parsedSup);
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
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const amountCheck = parseNumericInput(amountInput, {
    label: mode === "exclusive" ? "Pre-GST Amount" : "GST-Inclusive Amount",
    required: true,
    allowZero: true,
    min: 0,
  });

  const rateCheck = parseNumericInput(rateInput, {
    label: "GST Rate",
    required: true,
    allowZero: true,
    min: 0,
    max: 1000,
  });

  const inputsValid = amountCheck.valid && rateCheck.valid;
  const gstResult = inputsValid
    ? calculateGst(amountCheck.num, rateCheck.num, mode, supplyType)
    : null;

  const isCalculationValid = Boolean(gstResult && gstResult.valid);
  const calculationError = gstResult && !gstResult.valid ? gstResult.error : "";

  const trimmedAmount = amountInput.trim();
  const trimmedRate = rateInput.trim();

  const shareParams = useMemo<QueryParamMap>(() => {
    if (!isCalculationValid) return {};
    return {
      a: trimmedAmount,
      r: trimmedRate,
      mode,
      sup: supplyType,
    };
  }, [isCalculationValid, trimmedAmount, trimmedRate, mode, supplyType]);

  useEffect(() => {
    if (!hasHydratedUrlRef.current || !isCalculationValid) return;
    syncBrowserQueryParams(shareParams);
  }, [isCalculationValid, shareParams]);

  const shareUrl = buildToolShareUrl(
    pathname || "/tools/gst-calculator",
    shareParams
  );

  const halfRateDisplay = rateCheck.valid
    ? Number((rateCheck.num / 2).toFixed(4)).toString()
    : "—";

  const handleModeKeyDown = (e: KeyboardEvent<HTMLButtonElement>, current: GstMode) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      setMode(current === "exclusive" ? "inclusive" : "exclusive");
    }
  };

  const handleSupplyKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    current: GstSupplyType
  ) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      setSupplyType(current === "intra" ? "inter" : "intra");
    }
  };

  const handleReset = () => {
    setMode("exclusive");
    setSupplyType("intra");
    setAmountInput(DEFAULT_AMOUNT);
    setRateInput(DEFAULT_RATE);
    setCopied(false);
    setCopyError("");
    trackToolAction("tool_reset", "gst-calculator");
  };

  const gstSummaryText = (() => {
    if (!gstResult || !gstResult.valid) return "";
    const modeLabel =
      mode === "exclusive"
        ? "Add GST (Exclusive -> Inclusive)"
        : "Remove GST (Inclusive -> Pre-GST)";
    const splitLines =
      supplyType === "intra"
        ? `• CGST (${halfRateDisplay}%): ₹${formatInr2(gstResult.cgstAmount)}\n• SGST (${halfRateDisplay}%): ₹${formatInr2(gstResult.sgstAmount)}`
        : `• IGST (${rateCheck.num}%): ₹${formatInr2(gstResult.igstAmount)}`;

    return `Indian GST Breakdown (${modeLabel}):
• Base / Net Amount: ₹${formatInr2(gstResult.baseAmount)}
• Total GST (${rateCheck.num}%): ₹${formatInr2(gstResult.gstAmount)}
${splitLines}
• Gross Total Payable: ₹${formatInr2(gstResult.totalAmount)}
Calculated via ToolHub (${shareUrl})`;
  })();

  const handleCopyBreakdown = async () => {
    if (!gstSummaryText) return;
    setCopyError("");

    const res = await copyTextSafe(gstSummaryText);
    if (res.ok) {
      setCopied(true);
      trackToolAction("copy_result", "gst-calculator", `${mode}_${supplyType}`);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy GST breakdown.");
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <RecentToolRecorder slug="gst-calculator" />
      {/* Mode & Supply Type Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <div>
          <span
            id="gst-mode-label"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
          >
            Calculation Mode
          </span>
          <div
            role="radiogroup"
            aria-labelledby="gst-mode-label"
            className="grid grid-cols-2 gap-2 p-1 bg-gray-950 border border-gray-800 rounded-xl"
          >
            <button
              type="button"
              role="radio"
              aria-checked={mode === "exclusive"}
              onClick={() => setMode("exclusive")}
              onKeyDown={(e) => handleModeKeyDown(e, "exclusive")}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                mode === "exclusive"
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                  : "text-gray-300 hover:text-white hover:bg-gray-900"
              }`}
            >
              Add GST (Exclusive)
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={mode === "inclusive"}
              onClick={() => setMode("inclusive")}
              onKeyDown={(e) => handleModeKeyDown(e, "inclusive")}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                mode === "inclusive"
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                  : "text-gray-300 hover:text-white hover:bg-gray-900"
              }`}
            >
              Remove GST (Inclusive)
            </button>
          </div>
        </div>

        <div>
          <span
            id="gst-supply-label"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
          >
            Supply Type
          </span>
          <div
            role="radiogroup"
            aria-labelledby="gst-supply-label"
            className="grid grid-cols-2 gap-2 p-1 bg-gray-950 border border-gray-800 rounded-xl"
          >
            <button
              type="button"
              role="radio"
              aria-checked={supplyType === "intra"}
              onClick={() => setSupplyType("intra")}
              onKeyDown={(e) => handleSupplyKeyDown(e, "intra")}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                supplyType === "intra"
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                  : "text-gray-300 hover:text-white hover:bg-gray-900"
              }`}
            >
              Intra-State (CGST + SGST)
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={supplyType === "inter"}
              onClick={() => setSupplyType("inter")}
              onKeyDown={(e) => handleSupplyKeyDown(e, "inter")}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                supplyType === "inter"
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                  : "text-gray-300 hover:text-white hover:bg-gray-900"
              }`}
            >
              Inter-State (IGST)
            </button>
          </div>
        </div>
      </div>

      {/* GST Slab Presets */}
      <div className="mb-6">
        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Quick Indian GST Rate Slabs
        </span>
        <div className="flex flex-wrap gap-2">
          {GST_SLABS.map((slab) => {
            const isActive = rateInput.trim() === slab;
            return (
              <button
                key={slab}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setRateInput(slab);
                  trackToolAction("apply_preset", "gst-calculator", `gst_${slab}pct`);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono tabular-nums font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isActive
                    ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white"
                    : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                }`}
              >
                {slab}%
              </button>
            );
          })}
        </div>
      </div>

      {/* Numeric Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="gst-amount" className="block text-sm font-medium text-gray-200 mb-1.5">
            {mode === "exclusive"
              ? "Net / Pre-GST Amount (₹)"
              : "Total / MRP Amount Including GST (₹)"}
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-3 text-sm font-mono text-gray-400">₹</span>
            <input
              id="gst-amount"
              type="text"
              inputMode="decimal"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder={mode === "exclusive" ? "e.g. 10000" : "e.g. 1180"}
              aria-invalid={Boolean(amountCheck.error)}
              aria-describedby={amountCheck.error ? "gst-amount-error" : "gst-amount-hint"}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-8 pr-4 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                amountCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
          </div>
          {amountCheck.error ? (
            <p id="gst-amount-error" role="alert" className="text-red-400 text-xs mt-1.5">
              {amountCheck.error}
            </p>
          ) : (
            <p id="gst-amount-hint" className="text-xs text-gray-400 mt-1.5">
              {mode === "exclusive"
                ? "Enter base taxable price before adding GST."
                : "Enter final bill or MRP amount to extract included GST."}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="gst-rate" className="block text-sm font-medium text-gray-200 mb-1.5">
            Custom GST Rate (%)
          </label>
          <div className="relative">
            <input
              id="gst-rate"
              type="text"
              inputMode="decimal"
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              placeholder="e.g. 18"
              aria-invalid={Boolean(rateCheck.error)}
              aria-describedby={rateCheck.error ? "gst-rate-error" : "gst-rate-hint"}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-10 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                rateCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
            <span className="absolute right-3.5 top-3 text-sm font-mono text-gray-400">%</span>
          </div>
          {rateCheck.error ? (
            <p id="gst-rate-error" role="alert" className="text-red-400 text-xs mt-1.5">
              {rateCheck.error}
            </p>
          ) : (
            <p id="gst-rate-hint" className="text-xs text-gray-400 mt-1.5">
              Supports 0% to 1,000% (standard slabs: 0.25%, 3%, 5%, 12%, 18%, 28%).
            </p>
          )}
        </div>
      </div>

      {calculationError && (
        <div
          role="alert"
          className="mb-6 bg-red-950/60 border border-red-700 text-red-300 text-sm px-4 py-3 rounded-xl"
        >
          {calculationError}
        </div>
      )}

      {/* Results Panel */}
      <div
        aria-live="polite"
        className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span className="text-xs uppercase tracking-wider text-gray-400">
            {mode === "exclusive"
              ? "Total Invoice Amount (Incl. GST)"
              : "Net Base Amount (Excl. GST)"}
          </span>
          {isCalculationValid && (
            <span className="text-xs font-mono tabular-nums text-blue-400">
              {supplyType === "intra"
                ? `CGST ${halfRateDisplay}% + SGST ${halfRateDisplay}%`
                : `IGST ${rateCheck.num}%`}
            </span>
          )}
        </div>

        <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 font-mono tabular-nums mb-4">
          {isCalculationValid && gstResult
            ? `₹${formatInr2(mode === "exclusive" ? gstResult.totalAmount : gstResult.baseAmount)}`
            : "—"}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-800">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Base / Taxable Amount</span>
            <span className="text-base sm:text-lg font-bold text-white font-mono tabular-nums">
              {isCalculationValid && gstResult ? `₹${formatInr2(gstResult.baseAmount)}` : "—"}
            </span>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">
              Total GST ({rateCheck.valid ? `${rateCheck.num}%` : "—"})
            </span>
            <span className="text-base sm:text-lg font-bold text-yellow-300 font-mono tabular-nums">
              {isCalculationValid && gstResult ? `₹${formatInr2(gstResult.gstAmount)}` : "—"}
            </span>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Gross Total Payable</span>
            <span className="text-base sm:text-lg font-bold text-green-400 font-mono tabular-nums">
              {isCalculationValid && gstResult ? `₹${formatInr2(gstResult.totalAmount)}` : "—"}
            </span>
          </div>
        </div>

        {/* Tax Split Row */}
        <div
          className={`grid gap-3 mt-3 ${
            supplyType === "intra" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {supplyType === "intra" ? (
            <>
              <div className="bg-gray-900/70 border border-gray-800 rounded-lg p-3 flex items-center justify-between gap-2">
                <span className="text-xs text-gray-300 font-medium">
                  CGST ({halfRateDisplay}%)
                </span>
                <span className="text-sm font-bold text-white font-mono tabular-nums">
                  {isCalculationValid && gstResult ? `₹${formatInr2(gstResult.cgstAmount)}` : "—"}
                </span>
              </div>
              <div className="bg-gray-900/70 border border-gray-800 rounded-lg p-3 flex items-center justify-between gap-2">
                <span className="text-xs text-gray-300 font-medium">
                  SGST / UTGST ({halfRateDisplay}%)
                </span>
                <span className="text-sm font-bold text-white font-mono tabular-nums">
                  {isCalculationValid && gstResult ? `₹${formatInr2(gstResult.sgstAmount)}` : "—"}
                </span>
              </div>
            </>
          ) : (
            <div className="bg-gray-900/70 border border-gray-800 rounded-lg p-3 flex items-center justify-between gap-2">
              <span className="text-xs text-gray-300 font-medium">
                IGST ({rateCheck.valid ? `${rateCheck.num}%` : "—"})
              </span>
              <span className="text-sm font-bold text-white font-mono tabular-nums">
                {isCalculationValid && gstResult ? `₹${formatInr2(gstResult.igstAmount)}` : "—"}
              </span>
            </div>
          )}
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
            onClick={handleCopyBreakdown}
            disabled={!isCalculationValid}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isCalculationValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed"
            }`}
          >
            {copied ? "✓ Copied GST Breakdown" : "📋 Copy GST Breakdown"}
          </button>
          {isCalculationValid && gstSummaryText ? (
            <a
              href={buildWhatsAppShareUrl(gstSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackToolAction("share_whatsapp", "gst-calculator", `${mode}_${supplyType}`)
              }
              aria-label="Share on WhatsApp — GST breakdown (opens in new tab)"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-green-700 hover:bg-green-800 text-white transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
            >
              <span aria-hidden="true">💬</span> Share on WhatsApp
            </a>
          ) : (
            <span className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed inline-flex items-center gap-1.5 select-none">
              <span aria-hidden="true">💬</span> Share on WhatsApp
            </span>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Reset
          </button>
        </div>

        <span className="text-xs text-gray-400">Calculated locally in browser</span>
      </div>
    </div>
  );
}
