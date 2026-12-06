"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import RecentToolRecorder from "@/components/RecentToolRecorder";
import { trackToolAction } from "@/lib/analytics";
import { calculateSip } from "@/lib/calculators";
import {
  buildWhatsAppShareUrl,
  copyTextSafe,
  formatInr2,
  formatInrRounded,
} from "@/lib/format";
import {
  buildToolShareUrl,
  pickNumericParam,
  readInitialSearchParams,
  syncBrowserQueryParams,
  type QueryParamMap,
} from "@/lib/urlState";
import { parseNumericInput } from "@/lib/validation";

const MONTHLY_SIP_PRESETS: { label: string; value: string; numValue: number }[] = [
  { label: "₹2,500", value: "2500", numValue: 2500 },
  { label: "₹5,000", value: "5000", numValue: 5000 },
  { label: "₹10,000", value: "10000", numValue: 10000 },
  { label: "₹25,000", value: "25000", numValue: 25000 },
];

const STEP_UP_PRESETS: { label: string; value: string; numValue: number }[] = [
  { label: "0% Fixed", value: "0", numValue: 0 },
  { label: "5% / yr", value: "5", numValue: 5 },
  { label: "10% / yr", value: "10", numValue: 10 },
  { label: "15% / yr", value: "15", numValue: 15 },
];

const DEFAULT_MONTHLY_SIP = "10000";
const DEFAULT_RETURN_RATE = "12";
const DEFAULT_YEARS = "15";
const DEFAULT_STEP_UP = "10";

export default function SipCalculator() {
  const [monthlyInput, setMonthlyInput] = useState<string>(DEFAULT_MONTHLY_SIP);
  const [rateInput, setRateInput] = useState<string>(DEFAULT_RETURN_RATE);
  const [yearsInput, setYearsInput] = useState<string>(DEFAULT_YEARS);
  const [stepUpInput, setStepUpInput] = useState<string>(DEFAULT_STEP_UP);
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
        const m = pickNumericParam(sp, "m");
        if (
          m !== null &&
          parseNumericInput(m, {
            label: "Monthly SIP Amount",
            required: true,
            allowZero: false,
            min: 1,
          }).valid
        ) {
          setMonthlyInput(m);
        }

        const r = pickNumericParam(sp, "r");
        if (
          r !== null &&
          parseNumericInput(r, {
            label: "Expected Annual Return",
            required: true,
            allowZero: true,
            min: 0,
            max: 100,
          }).valid
        ) {
          setRateInput(r);
        }

        const y = pickNumericParam(sp, "y");
        if (
          y !== null &&
          parseNumericInput(y, {
            label: "Investment Period",
            required: true,
            allowZero: false,
            integerOnly: true,
            min: 1,
            max: 50,
          }).valid
        ) {
          setYearsInput(y);
        }

        const su = pickNumericParam(sp, "su");
        if (
          su !== null &&
          parseNumericInput(su, {
            label: "Annual Step-Up",
            required: true,
            allowZero: true,
            min: 0,
            max: 100,
          }).valid
        ) {
          setStepUpInput(su);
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

  const monthlyCheck = parseNumericInput(monthlyInput, {
    label: "Monthly SIP Amount",
    required: true,
    allowZero: false,
    min: 1,
  });

  const rateCheck = parseNumericInput(rateInput, {
    label: "Expected Annual Return",
    required: true,
    allowZero: true,
    min: 0,
    max: 100,
  });

  const yearsCheck = parseNumericInput(yearsInput, {
    label: "Investment Period",
    required: true,
    allowZero: false,
    integerOnly: true,
    min: 1,
    max: 50,
  });

  const stepUpCheck = parseNumericInput(stepUpInput, {
    label: "Annual Step-Up",
    required: true,
    allowZero: true,
    min: 0,
    max: 100,
  });

  const inputsValid =
    monthlyCheck.valid &&
    rateCheck.valid &&
    yearsCheck.valid &&
    stepUpCheck.valid;

  const sipResult = inputsValid
    ? calculateSip(
        monthlyCheck.num,
        rateCheck.num,
        yearsCheck.num,
        stepUpCheck.num
      )
    : null;

  const isResultValid = Boolean(sipResult && sipResult.valid);
  const calcError = sipResult && !sipResult.valid ? sipResult.error : "";

  const trimmedMonthly = monthlyInput.trim();
  const trimmedRate = rateInput.trim();
  const trimmedYears = yearsInput.trim();
  const trimmedStepUp = stepUpInput.trim() || "0";

  const shareParams = useMemo<QueryParamMap>(() => {
    if (!isResultValid) return {};
    return {
      m: trimmedMonthly,
      r: trimmedRate,
      y: trimmedYears,
      su: trimmedStepUp,
    };
  }, [isResultValid, trimmedMonthly, trimmedRate, trimmedYears, trimmedStepUp]);

  useEffect(() => {
    if (!hasHydratedUrlRef.current || !isResultValid) return;
    syncBrowserQueryParams(shareParams);
  }, [isResultValid, shareParams]);

  const shareUrl = buildToolShareUrl(
    pathname || "/tools/sip-calculator",
    shareParams
  );

  const monthlySliderVal = monthlyCheck.valid
    ? Math.min(100000, Math.max(500, Math.round(monthlyCheck.num / 500) * 500))
    : 10000;
  const rateSliderVal = rateCheck.valid
    ? Math.min(30, Math.max(1, rateCheck.num))
    : 12;
  const yearsSliderVal = yearsCheck.valid
    ? Math.min(50, Math.max(1, yearsCheck.num))
    : 15;

  const investedSharePct =
    isResultValid && sipResult && sipResult.totalValue > 0
      ? Math.min(100, Math.max(0, (sipResult.totalInvested / sipResult.totalValue) * 100))
      : 100;
  const returnsSharePct = 100 - investedSharePct;

  const sipModeTag = stepUpCheck.valid && stepUpCheck.num > 0 ? "step_up" : "fixed";

  const handleReset = () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setMonthlyInput(DEFAULT_MONTHLY_SIP);
    setRateInput(DEFAULT_RETURN_RATE);
    setYearsInput(DEFAULT_YEARS);
    setStepUpInput(DEFAULT_STEP_UP);
    setShowSchedule(true);
    setCopied(false);
    setCopyError("");
    trackToolAction("tool_reset", "sip-calculator");
  };

  const sipSummaryText = (() => {
    if (!sipResult || !sipResult.valid) return "";
    const stepUpLine =
      stepUpCheck.num > 0
        ? `• Annual Step-Up: ${stepUpCheck.num}% / yr (+₹${formatInrRounded(sipResult.extraStepUpGain)} extra vs. fixed SIP)`
        : "• Annual Step-Up: 0% (Fixed Monthly SIP)";
    return `Mutual Fund SIP & Step-Up Projection:
• Starting Monthly SIP: ₹${formatInr2(monthlyCheck.num)}
• Expected Annual Return: ${rateCheck.num}% p.a.
• Investment Period: ${yearsCheck.num} ${yearsCheck.num === 1 ? "year" : "years"}
${stepUpLine}
• Total Amount Invested: ₹${formatInrRounded(sipResult.totalInvested)}
• Estimated Wealth Gained (Est. Returns): ₹${formatInrRounded(sipResult.estimatedReturns)}
• Estimated Total Value: ₹${formatInrRounded(sipResult.totalValue)} (${sipResult.returnMultiple.toFixed(2)}×)
Calculated via ToolHub (${shareUrl})`;
  })();

  const whatsAppUrl = sipSummaryText ? buildWhatsAppShareUrl(sipSummaryText) : "";

  const handleCopySummary = async () => {
    if (!sipSummaryText) return;
    setCopyError("");
    const res = await copyTextSafe(sipSummaryText);
    if (res.ok) {
      setCopied(true);
      trackToolAction("copy_result", "sip-calculator", sipModeTag);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy SIP projection summary.");
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <RecentToolRecorder slug="sip-calculator" />

      {/* Monthly SIP Quick Presets */}
      <div className="mb-6">
        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Quick Monthly SIP Presets
        </span>
        <div className="flex flex-wrap gap-2">
          {MONTHLY_SIP_PRESETS.map((preset) => {
            const isActive =
              monthlyCheck.valid && monthlyCheck.num === preset.numValue;
            return (
              <button
                key={preset.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setMonthlyInput(preset.value);
                  setCopyError("");
                  trackToolAction(
                    "apply_preset",
                    "sip-calculator",
                    `sip_${preset.value}`
                  );
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono tabular-nums font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isActive
                    ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white"
                    : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Inputs with Synced Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {/* Monthly SIP Amount */}
        <div className="bg-gray-950/60 border border-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <label
              htmlFor="sip-monthly"
              className="text-sm font-medium text-gray-200"
            >
              Monthly SIP Amount (₹)
            </label>
            <span className="text-xs font-mono tabular-nums text-blue-400">
              {monthlyCheck.valid
                ? `₹${formatInrRounded(monthlyCheck.num)} / mo`
                : "Enter amount"}
            </span>
          </div>

          <div className="relative mb-3">
            <span className="absolute left-3.5 top-2.5 text-sm font-mono text-gray-400">
              ₹
            </span>
            <input
              id="sip-monthly"
              type="text"
              inputMode="decimal"
              value={monthlyInput}
              onChange={(e) => setMonthlyInput(e.target.value)}
              placeholder="e.g. 10000"
              aria-invalid={Boolean(monthlyCheck.error)}
              aria-describedby={
                monthlyCheck.error ? "sip-monthly-error" : "sip-monthly-hint"
              }
              className={`w-full bg-gray-950 border text-white rounded-xl pl-8 pr-4 py-2 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                monthlyCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
          </div>

          <input
            type="range"
            min={500}
            max={100000}
            step={500}
            value={monthlySliderVal}
            aria-label="Monthly SIP Amount slider"
            aria-valuetext={`₹${formatInrRounded(monthlySliderVal)}`}
            onChange={(e) => setMonthlyInput(e.target.value)}
            className="w-full h-2 bg-gray-800 rounded-lg accent-blue-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          />
          <div className="flex justify-between text-[11px] font-mono tabular-nums text-gray-400 mt-1">
            <span>₹500</span>
            <span>₹50,000</span>
            <span>₹1,00,000+</span>
          </div>

          {monthlyCheck.error ? (
            <p
              id="sip-monthly-error"
              role="alert"
              className="text-red-400 text-xs mt-1.5"
            >
              {monthlyCheck.error}
            </p>
          ) : (
            <p id="sip-monthly-hint" className="text-xs text-gray-400 mt-1.5">
              Slider adjusts ₹500–₹1,00,000; type higher SIP amounts directly above.
            </p>
          )}
        </div>

        {/* Expected Annual Return % */}
        <div className="bg-gray-950/60 border border-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <label
              htmlFor="sip-return"
              className="text-sm font-medium text-gray-200"
            >
              Expected Annual Return (%)
            </label>
            <span className="text-xs font-mono tabular-nums text-blue-400">
              {rateCheck.valid ? `${rateCheck.num}% p.a.` : "—"}
            </span>
          </div>

          <div className="relative mb-3">
            <input
              id="sip-return"
              type="text"
              inputMode="decimal"
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              placeholder="e.g. 12"
              aria-invalid={Boolean(rateCheck.error)}
              aria-describedby={
                rateCheck.error ? "sip-return-error" : "sip-return-hint"
              }
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-10 py-2 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                rateCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
            <span className="absolute right-3.5 top-2.5 text-sm font-mono text-gray-400">
              %
            </span>
          </div>

          <input
            type="range"
            min={1}
            max={30}
            step={0.5}
            value={rateSliderVal}
            aria-label="Expected Annual Return percentage slider"
            aria-valuetext={`${rateSliderVal}% per annum`}
            onChange={(e) => setRateInput(e.target.value)}
            className="w-full h-2 bg-gray-800 rounded-lg accent-blue-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          />
          <div className="flex justify-between text-[11px] font-mono tabular-nums text-gray-400 mt-1">
            <span>1%</span>
            <span>15%</span>
            <span>30%</span>
          </div>

          {rateCheck.error ? (
            <p
              id="sip-return-error"
              role="alert"
              className="text-red-400 text-xs mt-1.5"
            >
              {rateCheck.error}
            </p>
          ) : (
            <p id="sip-return-hint" className="text-xs text-gray-400 mt-1.5">
              Compounded monthly (1%–30% slider; supports 0%–100%).
            </p>
          )}
        </div>

        {/* Investment Period in Years */}
        <div className="bg-gray-950/60 border border-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <label
              htmlFor="sip-years"
              className="text-sm font-medium text-gray-200"
            >
              Investment Period (Years)
            </label>
            <span className="text-xs font-mono tabular-nums text-blue-400">
              {yearsCheck.valid
                ? `${yearsCheck.num} ${yearsCheck.num === 1 ? "yr" : "yrs"} (${yearsCheck.num * 12} mos)`
                : "—"}
            </span>
          </div>

          <div className="relative mb-3">
            <input
              id="sip-years"
              type="text"
              inputMode="numeric"
              value={yearsInput}
              onChange={(e) => setYearsInput(e.target.value)}
              placeholder="e.g. 15"
              aria-invalid={Boolean(yearsCheck.error)}
              aria-describedby={
                yearsCheck.error ? "sip-years-error" : "sip-years-hint"
              }
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-16 py-2 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                yearsCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
            <span className="absolute right-3.5 top-2.5 text-xs font-mono text-gray-400">
              years
            </span>
          </div>

          <input
            type="range"
            min={1}
            max={50}
            step={1}
            value={yearsSliderVal}
            aria-label="Investment Period in years slider"
            aria-valuetext={`${yearsSliderVal} years`}
            onChange={(e) => setYearsInput(e.target.value)}
            className="w-full h-2 bg-gray-800 rounded-lg accent-blue-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          />
          <div className="flex justify-between text-[11px] font-mono tabular-nums text-gray-400 mt-1">
            <span>1 yr</span>
            <span>25 yrs</span>
            <span>50 yrs</span>
          </div>

          {yearsCheck.error ? (
            <p
              id="sip-years-error"
              role="alert"
              className="text-red-400 text-xs mt-1.5"
            >
              {yearsCheck.error}
            </p>
          ) : (
            <p id="sip-years-hint" className="text-xs text-gray-400 mt-1.5">
              Whole number of years between 1 and 50.
            </p>
          )}
        </div>

        {/* Annual Step-Up % */}
        <div className="bg-gray-950/60 border border-gray-800 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="sip-stepup"
                className="text-sm font-medium text-gray-200"
              >
                Annual Step-Up (%)
              </label>
              <span className="text-xs font-mono tabular-nums text-emerald-400">
                {stepUpCheck.valid
                  ? stepUpCheck.num === 0
                    ? "Fixed SIP"
                    : `+${stepUpCheck.num}% / yr`
                  : "—"}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {STEP_UP_PRESETS.map((preset) => {
                const isActive =
                  stepUpCheck.valid && stepUpCheck.num === preset.numValue;
                return (
                  <button
                    key={preset.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setStepUpInput(preset.value);
                      setCopyError("");
                      trackToolAction(
                        "apply_preset",
                        "sip-calculator",
                        `stepup_${preset.value}`
                      );
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono tabular-nums font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isActive
                        ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white"
                        : "bg-gray-900 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <input
                id="sip-stepup"
                type="text"
                inputMode="decimal"
                value={stepUpInput}
                onChange={(e) => setStepUpInput(e.target.value)}
                placeholder="e.g. 10"
                aria-invalid={Boolean(stepUpCheck.error)}
                aria-describedby={
                  stepUpCheck.error ? "sip-stepup-error" : "sip-stepup-hint"
                }
                className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-16 py-2 font-mono tabular-nums text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                  stepUpCheck.error
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-700 focus:border-blue-500"
                }`}
              />
              <span className="absolute right-3.5 top-2.5 text-xs font-mono text-gray-400">
                % / yr
              </span>
            </div>
          </div>

          {stepUpCheck.error ? (
            <p
              id="sip-stepup-error"
              role="alert"
              className="text-red-400 text-xs mt-1.5"
            >
              {stepUpCheck.error}
            </p>
          ) : (
            <p id="sip-stepup-hint" className="text-xs text-gray-400 mt-1.5">
              Increase your monthly SIP automatically once every year (0%–100%).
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

      {/* Results Panel */}
      <div
        aria-live="polite"
        className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <span className="text-xs uppercase tracking-wider text-gray-400">
            Estimated Total Value
          </span>
          {isResultValid && sipResult && (
            <span className="text-xs text-gray-400 font-mono tabular-nums">
              Exact:{" "}
              <strong className="text-gray-200">
                ₹{formatInr2(sipResult.totalValue)}
              </strong>
            </span>
          )}
        </div>

        <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 font-mono tabular-nums mb-4">
          {isResultValid && sipResult
            ? `₹${formatInrRounded(sipResult.totalValue)}`
            : "—"}
        </div>

        {/* Step-Up Extra Wealth Bonus Badge */}
        {isResultValid && sipResult && stepUpCheck.num > 0 && (
          <div className="mb-4 bg-emerald-950/60 border border-emerald-700/70 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-900/90 border border-emerald-600 text-emerald-200">
                +{stepUpCheck.num}% Step-Up Bonus
              </span>
              <span className="text-xs sm:text-sm text-emerald-100 font-medium tabular-nums">
                +₹{formatInrRounded(sipResult.extraStepUpGain)} extra wealth vs. Fixed SIP
              </span>
            </div>
            <span className="text-xs font-mono tabular-nums text-emerald-300">
              Fixed SIP Value: ₹{formatInrRounded(sipResult.regularSipValue)}
            </span>
          </div>
        )}

        {/* Output Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-gray-800 mb-5">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">
              Estimated Total Value
            </span>
            <span className="text-base sm:text-lg font-bold text-blue-300 font-mono tabular-nums">
              {isResultValid && sipResult
                ? `₹${formatInrRounded(sipResult.totalValue)}`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">
              Total Amount Invested
            </span>
            <span className="text-base sm:text-lg font-bold text-white font-mono tabular-nums">
              {isResultValid && sipResult
                ? `₹${formatInrRounded(sipResult.totalInvested)}`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">
              Est. Returns (Wealth Gained)
            </span>
            <span className="text-base sm:text-lg font-bold text-green-400 font-mono tabular-nums">
              {isResultValid && sipResult
                ? `₹${formatInrRounded(sipResult.estimatedReturns)}`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">
              Return Multiple
            </span>
            <span className="text-base sm:text-lg font-bold text-yellow-300 font-mono tabular-nums">
              {isResultValid && sipResult
                ? `${sipResult.returnMultiple.toFixed(2)}×`
                : "—"}
            </span>
          </div>
        </div>

        {/* Visual Invested vs Returns Bar */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
            <span className="text-gray-300 font-medium inline-flex items-center gap-1.5 tabular-nums">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block"
                aria-hidden="true"
              />
              Invested:{" "}
              <strong className="text-white">
                {isResultValid && sipResult
                  ? `${investedSharePct.toFixed(1)}% (₹${formatInrRounded(sipResult.totalInvested)})`
                  : "—"}
              </strong>
            </span>
            <span className="text-gray-300 font-medium inline-flex items-center gap-1.5 tabular-nums">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-green-500 inline-block"
                aria-hidden="true"
              />
              Est. Returns:{" "}
              <strong className="text-green-300">
                {isResultValid && sipResult
                  ? `${returnsSharePct.toFixed(1)}% (₹${formatInrRounded(sipResult.estimatedReturns)})`
                  : "—"}
              </strong>
            </span>
          </div>

          <div
            className="w-full h-3 bg-gray-800 rounded-full overflow-hidden flex"
            role="img"
            aria-label={
              isResultValid && sipResult
                ? `SIP wealth split: ${investedSharePct.toFixed(1)}% invested capital and ${returnsSharePct.toFixed(1)}% estimated returns`
                : "SIP wealth split bar unavailable"
            }
          >
            <div
              className="h-full bg-blue-500 transition-all duration-200"
              style={{ width: `${investedSharePct}%` }}
            />
            <div
              className="h-full bg-green-500 transition-all duration-200"
              style={{ width: `${returnsSharePct}%` }}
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
            {copied ? "✓ Copied SIP Summary" : "📋 Copy SIP Summary"}
          </button>

          {isResultValid && whatsAppUrl ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackToolAction("share_whatsapp", "sip-calculator", sipModeTag)
              }
              aria-label="Share on WhatsApp — SIP projection summary (opens in new tab)"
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
              SIP summary copied to clipboard.
            </span>
          )}
        </div>

        <button
          type="button"
          aria-expanded={showSchedule}
          aria-controls="sip-growth-schedule"
          onClick={() => setShowSchedule((prev) => !prev)}
          disabled={!isResultValid}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
            isResultValid
              ? "bg-gray-950 hover:bg-gray-800 text-blue-400 border-gray-700"
              : "bg-gray-950 text-gray-400 border-gray-800 opacity-50 cursor-not-allowed"
          }`}
        >
          {showSchedule ? "Hide Growth Schedule" : "Show Growth Schedule"}
        </button>
      </div>

      {/* Year-by-Year Growth Schedule Table */}
      {isResultValid && sipResult && showSchedule && (
        <div id="sip-growth-schedule" className="border-t border-gray-800 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h2 className="text-base sm:text-lg font-bold text-white">
              Year-by-Year Growth Schedule
            </h2>
            <span className="text-xs text-gray-400 tabular-nums">
              Values rounded to nearest ₹ · {sipResult.schedule.length}{" "}
              {sipResult.schedule.length === 1 ? "year" : "years"}
            </span>
          </div>
          <p className="text-xs text-gray-400 mb-3 sm:hidden">
            Swipe horizontally to view all SIP growth columns →
          </p>

          <div
            tabIndex={0}
            role="region"
            aria-label="Year-by-year SIP growth schedule table"
            className="overflow-x-auto max-h-96 overflow-y-auto border border-gray-800 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Year-by-year SIP growth schedule showing monthly SIP contribution, cumulative amount invested, cumulative gains, and closing portfolio value in Indian rupees
              </caption>
              <thead className="sticky top-0 bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Year
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Monthly SIP
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Invested to Date
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Gains to Date
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Closing Value
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 font-mono tabular-nums">
                {sipResult.schedule.map((row) => (
                  <tr
                    key={row.year}
                    className="hover:bg-gray-950/60 transition-colors"
                  >
                    <th
                      scope="row"
                      className="p-3.5 font-sans font-semibold text-white whitespace-nowrap"
                    >
                      Year {row.year}
                    </th>
                    <td className="p-3.5 text-right text-blue-300 whitespace-nowrap">
                      ₹{formatInrRounded(row.monthlySip)}
                    </td>
                    <td className="p-3.5 text-right text-gray-200 whitespace-nowrap">
                      ₹{formatInrRounded(row.investedToDate)}
                    </td>
                    <td className="p-3.5 text-right text-green-400 whitespace-nowrap">
                      ₹{formatInrRounded(row.gainsToDate)}
                    </td>
                    <td className="p-3.5 text-right text-white font-semibold whitespace-nowrap">
                      ₹{formatInrRounded(row.closingValue)}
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
