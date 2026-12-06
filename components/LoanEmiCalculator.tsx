"use client";

import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { calculateLoanEmi } from "@/lib/calculators";
import { copyTextSafe, formatInr2, formatInrRounded, buildWhatsAppShareUrl } from "@/lib/format";
import { parseNumericInput } from "@/lib/validation";
import { trackToolAction } from "@/lib/analytics";
import {
  buildToolShareUrl,
  pickNumericParam,
  readInitialSearchParams,
  syncBrowserQueryParams,
  type QueryParamMap,
} from "@/lib/urlState";
import RecentToolRecorder from "@/components/RecentToolRecorder";

type TenureUnit = "years" | "months";

interface LoanPreset {
  id: string;
  label: string;
  principal: string;
  rate: string;
  tenure: string;
  tenureUnit: TenureUnit;
}

const LOAN_PRESETS: LoanPreset[] = [
  {
    id: "home",
    label: "Home Loan (₹50L, 8.5%, 20Y)",
    principal: "5000000",
    rate: "8.5",
    tenure: "20",
    tenureUnit: "years",
  },
  {
    id: "car",
    label: "Car Loan (₹10L, 9%, 5Y)",
    principal: "1000000",
    rate: "9",
    tenure: "5",
    tenureUnit: "years",
  },
  {
    id: "bike",
    label: "Two-Wheeler (₹1.2L, 11%, 3Y)",
    principal: "120000",
    rate: "11",
    tenure: "3",
    tenureUnit: "years",
  },
  {
    id: "personal",
    label: "Personal Loan (₹3L, 12%, 3Y)",
    principal: "300000",
    rate: "12",
    tenure: "3",
    tenureUnit: "years",
  },
];

const DEFAULT_PRESET = LOAN_PRESETS[0]!;

export default function LoanEmiCalculator() {
  const [principalInput, setPrincipalInput] = useState<string>(DEFAULT_PRESET.principal);
  const [rateInput, setRateInput] = useState<string>(DEFAULT_PRESET.rate);
  const [tenureInput, setTenureInput] = useState<string>(DEFAULT_PRESET.tenure);
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>(DEFAULT_PRESET.tenureUnit);
  const [showSchedule, setShowSchedule] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string>("");
  const pathname = usePathname();
  const hasHydratedUrlRef = useRef(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        const p = pickNumericParam(sp, "p");
        if (
          p !== null &&
          parseNumericInput(p, {
            label: "Loan Amount",
            required: true,
            allowZero: false,
            min: 1,
          }).valid
        ) {
          setPrincipalInput(p);
        }

        const r = pickNumericParam(sp, "r");
        if (
          r !== null &&
          parseNumericInput(r, {
            label: "Annual Interest Rate",
            required: true,
            allowZero: true,
            min: 0,
            max: 200,
          }).valid
        ) {
          setRateInput(r);
        }

        const y = pickNumericParam(sp, "y");
        const m = pickNumericParam(sp, "m");
        if (
          y !== null &&
          parseNumericInput(y, {
            label: "Tenure (Years)",
            required: true,
            allowZero: false,
            integerOnly: true,
            min: 1,
            max: 30,
          }).valid
        ) {
          setTenureUnit("years");
          setTenureInput(y);
        } else if (
          m !== null &&
          parseNumericInput(m, {
            label: "Tenure (Months)",
            required: true,
            allowZero: false,
            integerOnly: true,
            min: 1,
            max: 360,
          }).valid
        ) {
          setTenureUnit("months");
          setTenureInput(m);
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

  const principalCheck = parseNumericInput(principalInput, {
    label: "Loan Amount",
    required: true,
    allowZero: false,
    min: 1,
  });

  const rateCheck = parseNumericInput(rateInput, {
    label: "Annual Interest Rate",
    required: true,
    allowZero: true,
    min: 0,
    max: 200,
  });

  const tenureMax = tenureUnit === "years" ? 30 : 360;
  const tenureCheck = parseNumericInput(tenureInput, {
    label: tenureUnit === "years" ? "Tenure (Years)" : "Tenure (Months)",
    required: true,
    allowZero: false,
    integerOnly: true,
    min: 1,
    max: tenureMax,
  });

  const tenureMonths = tenureCheck.valid
    ? tenureUnit === "years"
      ? tenureCheck.num * 12
      : tenureCheck.num
    : 0;

  const inputsValid = principalCheck.valid && rateCheck.valid && tenureCheck.valid;
  const emiResult = inputsValid
    ? calculateLoanEmi(principalCheck.num, rateCheck.num, tenureMonths)
    : null;

  const isResultValid = Boolean(emiResult && emiResult.valid);
  const calcError = emiResult && !emiResult.valid ? emiResult.error : "";

  const trimmedPrincipal = principalInput.trim();
  const trimmedRate = rateInput.trim();
  const trimmedTenure = tenureInput.trim();

  const shareParams = useMemo<QueryParamMap>(() => {
    if (!isResultValid) return {};
    if (tenureUnit === "months") {
      return {
        p: trimmedPrincipal,
        r: trimmedRate,
        m: trimmedTenure,
      };
    }
    return {
      p: trimmedPrincipal,
      r: trimmedRate,
      y: trimmedTenure,
    };
  }, [isResultValid, tenureUnit, trimmedPrincipal, trimmedRate, trimmedTenure]);

  useEffect(() => {
    if (!hasHydratedUrlRef.current || !isResultValid) return;
    syncBrowserQueryParams(shareParams);
  }, [isResultValid, shareParams]);

  const shareUrl = buildToolShareUrl(
    pathname || "/tools/loan-emi-calculator",
    shareParams
  );

  const handleTenureUnitChange = (nextUnit: TenureUnit) => {
    if (nextUnit === tenureUnit) return;
    if (tenureCheck.valid) {
      if (nextUnit === "months") {
        setTenureInput(String(tenureCheck.num * 12));
      } else {
        const approxYears = Math.min(30, Math.max(1, Math.round(tenureCheck.num / 12)));
        setTenureInput(String(approxYears));
      }
    }
    setTenureUnit(nextUnit);
  };

  const handleTenureKeyDown = (e: KeyboardEvent<HTMLButtonElement>, current: TenureUnit) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      handleTenureUnitChange(current === "years" ? "months" : "years");
    }
  };

  const applyPresetFields = (preset: LoanPreset) => {
    setPrincipalInput(preset.principal);
    setRateInput(preset.rate);
    setTenureInput(preset.tenure);
    setTenureUnit(preset.tenureUnit);
    setCopyError("");
  };

  const handleApplyPreset = (preset: LoanPreset) => {
    applyPresetFields(preset);
    trackToolAction("apply_preset", "loan-emi-calculator", preset.id);
  };

  const handleReset = () => {
    applyPresetFields(DEFAULT_PRESET);
    setShowSchedule(true);
    setCopied(false);
    trackToolAction("tool_reset", "loan-emi-calculator");
  };

  const emiSummaryText = (() => {
    if (!emiResult || !emiResult.valid) return "";
    const tenureSummary =
      tenureUnit === "years"
        ? `${tenureCheck.num} years (${tenureMonths} months)`
        : `${tenureMonths} months`;
    return `Indian Loan EMI Summary:
• Loan Principal: ₹${formatInr2(principalCheck.num)}
• Interest Rate: ${rateCheck.num}% p.a. (reducing balance)
• Loan Tenure: ${tenureSummary}
• Monthly EMI: ₹${formatInr2(emiResult.monthlyEmi)}
• Total Interest Payable: ₹${formatInr2(emiResult.totalInterest)} (${emiResult.interestSharePct.toFixed(1)}%)
• Total Amount Payable: ₹${formatInr2(emiResult.totalPayable)}
Calculated via ToolHub (${shareUrl})`;
  })();

  const handleCopySummary = async () => {
    if (!emiSummaryText) return;
    setCopyError("");

    const res = await copyTextSafe(emiSummaryText);
    if (res.ok) {
      setCopied(true);
      trackToolAction("copy_result", "loan-emi-calculator", tenureUnit);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy EMI summary.");
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <RecentToolRecorder slug="loan-emi-calculator" />
      {/* Quick Indian Loan Presets */}
      <div className="mb-6">
        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Quick Indian Loan Presets
        </span>
        <div className="flex flex-wrap gap-2">
          {LOAN_PRESETS.map((preset) => {
            const isActive =
              principalInput.trim() === preset.principal &&
              rateInput.trim() === preset.rate &&
              tenureUnit === preset.tenureUnit &&
              tenureInput.trim() === preset.tenure;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isActive
                    ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                    : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Principal */}
        <div>
          <label htmlFor="emi-principal" className="block text-sm font-medium text-gray-200 mb-1.5">
            Loan Amount (₹)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-3 text-sm font-mono text-gray-400">₹</span>
            <input
              id="emi-principal"
              type="text"
              inputMode="decimal"
              value={principalInput}
              onChange={(e) => setPrincipalInput(e.target.value)}
              placeholder="e.g. 5000000"
              aria-invalid={Boolean(principalCheck.error)}
              aria-describedby={principalCheck.error ? "emi-principal-error" : "emi-principal-hint"}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-8 pr-4 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                principalCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
          </div>
          {principalCheck.error ? (
            <p id="emi-principal-error" role="alert" className="text-red-400 text-xs mt-1.5">
              {principalCheck.error}
            </p>
          ) : (
            <p id="emi-principal-hint" className="text-xs text-gray-400 mt-1.5 tabular-nums">
              {principalCheck.valid ? `₹${formatInrRounded(principalCheck.num)}` : "Enter principal in ₹"}
            </p>
          )}
        </div>

        {/* Interest Rate */}
        <div>
          <label htmlFor="emi-rate" className="block text-sm font-medium text-gray-200 mb-1.5">
            Interest Rate (% p.a.)
          </label>
          <div className="relative">
            <input
              id="emi-rate"
              type="text"
              inputMode="decimal"
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              placeholder="e.g. 8.5"
              aria-invalid={Boolean(rateCheck.error)}
              aria-describedby={rateCheck.error ? "emi-rate-error" : "emi-rate-hint"}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-10 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                rateCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
            <span className="absolute right-3.5 top-3 text-sm font-mono text-gray-400">%</span>
          </div>
          {rateCheck.error ? (
            <p id="emi-rate-error" role="alert" className="text-red-400 text-xs mt-1.5">
              {rateCheck.error}
            </p>
          ) : (
            <p id="emi-rate-hint" className="text-xs text-gray-400 mt-1.5">
              Annual reducing-balance rate (0–200%).
            </p>
          )}
        </div>

        {/* Tenure + Toggle */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="emi-tenure" className="text-sm font-medium text-gray-200">
              Loan Tenure
            </label>
            <div
              role="radiogroup"
              aria-label="Loan tenure unit"
              className="inline-flex p-0.5 bg-gray-950 border border-gray-800 rounded-lg"
            >
              <button
                type="button"
                role="radio"
                aria-checked={tenureUnit === "years"}
                onClick={() => handleTenureUnitChange("years")}
                onKeyDown={(e) => handleTenureKeyDown(e, "years")}
                className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  tenureUnit === "years"
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Years
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={tenureUnit === "months"}
                onClick={() => handleTenureUnitChange("months")}
                onKeyDown={(e) => handleTenureKeyDown(e, "months")}
                className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  tenureUnit === "months"
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Months
              </button>
            </div>
          </div>

          <div className="relative">
            <input
              id="emi-tenure"
              type="text"
              inputMode="numeric"
              value={tenureInput}
              onChange={(e) => setTenureInput(e.target.value)}
              placeholder={tenureUnit === "years" ? "e.g. 20" : "e.g. 240"}
              aria-invalid={Boolean(tenureCheck.error)}
              aria-describedby={tenureCheck.error ? "emi-tenure-error" : "emi-tenure-hint"}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-16 py-2.5 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                tenureCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
            <span className="absolute right-3.5 top-3 text-xs font-mono text-gray-400">
              {tenureUnit === "years" ? "yrs" : "mos"}
            </span>
          </div>
          {tenureCheck.error ? (
            <p id="emi-tenure-error" role="alert" className="text-red-400 text-xs mt-1.5">
              {tenureCheck.error}
            </p>
          ) : (
            <p id="emi-tenure-hint" className="text-xs text-gray-400 mt-1.5 tabular-nums">
              {tenureUnit === "years"
                ? `1–30 years (${tenureMonths} total months)`
                : "1–360 months"}
            </p>
          )}
        </div>
      </div>

      {calcError && (
        <div
          role="alert"
          className="mb-6 bg-red-950/60 border border-red-700 text-red-300 text-sm px-4 py-3 rounded-xl"
        >
          {calcError}
        </div>
      )}

      {/* Results Summary & Breakdown Bar */}
      <div
        aria-live="polite"
        className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <span className="text-xs uppercase tracking-wider text-gray-400">
            Estimated Monthly EMI
          </span>
          {isResultValid && emiResult && (
            <span className="text-xs text-gray-400 tabular-nums">
              Rounded: <strong className="text-gray-200">₹{formatInrRounded(emiResult.monthlyEmi)}</strong> / month
            </span>
          )}
        </div>

        <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 font-mono tabular-nums mb-4">
          {isResultValid && emiResult ? `₹${formatInr2(emiResult.monthlyEmi)}` : "—"}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-800 mb-5">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Principal Loan Amount</span>
            <span className="text-base sm:text-lg font-bold text-white font-mono tabular-nums">
              {isResultValid ? `₹${formatInr2(principalCheck.num)}` : "—"}
            </span>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Total Interest Payable</span>
            <span className="text-base sm:text-lg font-bold text-yellow-300 font-mono tabular-nums">
              {isResultValid && emiResult ? `₹${formatInr2(emiResult.totalInterest)}` : "—"}
            </span>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Total Amount Payable</span>
            <span className="text-base sm:text-lg font-bold text-green-400 font-mono tabular-nums">
              {isResultValid && emiResult ? `₹${formatInr2(emiResult.totalPayable)}` : "—"}
            </span>
          </div>
        </div>

        {/* Visual Principal vs Interest Bar */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
            <span className="text-gray-300 font-medium inline-flex items-center gap-1.5 tabular-nums">
              <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block" aria-hidden="true" />
              Principal:{" "}
              <strong className="text-white">
                {isResultValid && emiResult
                  ? `${emiResult.principalSharePct.toFixed(1)}% (₹${formatInrRounded(principalCheck.num)})`
                  : "—"}
              </strong>
            </span>
            <span className="text-gray-300 font-medium inline-flex items-center gap-1.5 tabular-nums">
              <span className="w-2.5 h-2.5 rounded-sm bg-yellow-400 inline-block" aria-hidden="true" />
              Interest:{" "}
              <strong className="text-yellow-300">
                {isResultValid && emiResult
                  ? `${emiResult.interestSharePct.toFixed(1)}% (₹${formatInrRounded(emiResult.totalInterest)})`
                  : "—"}
              </strong>
            </span>
          </div>

          <div
            className="w-full h-3 bg-gray-800 rounded-full overflow-hidden flex"
            role="img"
            aria-label={
              isResultValid && emiResult
                ? `Repayment split: ${emiResult.principalSharePct.toFixed(1)}% principal and ${emiResult.interestSharePct.toFixed(1)}% interest`
                : "Repayment split bar unavailable"
            }
          >
            <div
              className="h-full bg-blue-500 transition-all duration-200"
              style={{
                width: `${isResultValid && emiResult ? emiResult.principalSharePct : 100}%`,
              }}
            />
            <div
              className="h-full bg-yellow-400 transition-all duration-200"
              style={{
                width: `${isResultValid && emiResult ? emiResult.interestSharePct : 0}%`,
              }}
            />
          </div>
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
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            disabled={!isResultValid}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isResultValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed"
            }`}
          >
            {copied ? "✓ Copied EMI Summary" : "📋 Copy EMI Summary"}
          </button>
          {isResultValid && emiSummaryText ? (
            <a
              href={buildWhatsAppShareUrl(emiSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackToolAction("share_whatsapp", "loan-emi-calculator", tenureUnit)
              }
              aria-label="Share on WhatsApp — loan EMI summary (opens in new tab)"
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

        <button
          type="button"
          aria-expanded={showSchedule}
          aria-controls="emi-amortization-section"
          onClick={() => setShowSchedule((prev) => !prev)}
          disabled={!isResultValid}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
            isResultValid
              ? "bg-gray-950 hover:bg-gray-800 text-blue-400 border-gray-700"
              : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
          }`}
        >
          {showSchedule ? "Hide Amortization Schedule" : "Show Amortization Schedule"}
        </button>
      </div>

      {/* Year-by-Year Amortization Schedule */}
      {isResultValid && emiResult && showSchedule && (
        <div id="emi-amortization-section" className="border-t border-gray-800 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h2 className="text-base sm:text-lg font-bold text-white">
              Year-by-Year Amortization Schedule
            </h2>
            <span className="text-xs text-gray-400">
              Values rounded to nearest ₹ · {emiResult.schedule.length}{" "}
              {emiResult.schedule.length === 1 ? "year" : "years"}
            </span>
          </div>
          <p className="text-xs text-gray-400 mb-3 sm:hidden">
            Swipe horizontally to view all repayment columns →
          </p>

          <div className="overflow-x-auto border border-gray-800 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Year-by-year loan amortization schedule showing principal paid, interest paid, total annual payment, and closing balance in Indian rupees
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Year
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Principal Paid
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Interest Paid
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Total Payment
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Closing Balance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 font-mono tabular-nums">
                {emiResult.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-gray-950/60 transition-colors">
                    <th scope="row" className="p-3.5 font-sans font-semibold text-white whitespace-nowrap">
                      Year {row.year}
                    </th>
                    <td className="p-3.5 text-right text-blue-300 whitespace-nowrap">
                      ₹{formatInrRounded(row.principalPaid)}
                    </td>
                    <td className="p-3.5 text-right text-yellow-300 whitespace-nowrap">
                      ₹{formatInrRounded(row.interestPaid)}
                    </td>
                    <td className="p-3.5 text-right text-white font-semibold whitespace-nowrap">
                      ₹{formatInrRounded(row.totalPaid)}
                    </td>
                    <td className="p-3.5 text-right text-gray-300 whitespace-nowrap">
                      ₹{formatInrRounded(row.closingBalance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
