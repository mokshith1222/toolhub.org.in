"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import RecentToolRecorder from "@/components/RecentToolRecorder";
import { trackToolAction } from "@/lib/analytics";
import { calculateExactAge, checkExamAgeEligibility } from "@/lib/calculators";
import { buildWhatsAppShareUrl, copyTextSafe } from "@/lib/format";
import {
  buildToolShareUrl,
  pickEnumParam,
  pickIsoDateParam,
  pickNumericParam,
  type QueryParamMap,
  readInitialSearchParams,
  syncBrowserQueryParams,
} from "@/lib/urlState";
import { parseNumericInput } from "@/lib/validation";

const DEFAULT_DOB = "2002-05-15";
const DEFAULT_SSR_TODAY = "2026-12-06";

interface ExamPreset {
  id: string;
  label: string;
  isoDate: string;
}

const EXAM_CUTOFF_PRESETS: ExamPreset[] = [
  { id: "jan-2026", label: "1 Jan 2026", isoDate: "2026-01-01" },
  { id: "jul-2026", label: "1 Jul 2026", isoDate: "2026-07-01" },
  { id: "aug-2026", label: "1 Aug 2026 (UPSC/SSC)", isoDate: "2026-08-01" },
  { id: "jan-2027", label: "1 Jan 2027", isoDate: "2027-01-01" },
];

interface ExamLimitPreset {
  id: string;
  label: string;
  minAge: string;
  baseMaxAge: string;
}

const EXAM_LIMIT_PRESETS: ExamLimitPreset[] = [
  { id: "upsc_cse", label: "UPSC CSE (21–32 yrs)", minAge: "21", baseMaxAge: "32" },
  { id: "ssc_cgl", label: "SSC CGL (18–30 yrs)", minAge: "18", baseMaxAge: "30" },
  { id: "ssc_chsl", label: "SSC CHSL (18–27 yrs)", minAge: "18", baseMaxAge: "27" },
  { id: "ibps_po", label: "IBPS PO (20–30 yrs)", minAge: "20", baseMaxAge: "30" },
  { id: "rrb_ntpc", label: "RRB NTPC (18–33 yrs)", minAge: "18", baseMaxAge: "33" },
];

interface CategoryRelaxationOption {
  id: string;
  label: string;
  years: number;
}

const CATEGORY_RELAXATIONS: CategoryRelaxationOption[] = [
  { id: "gen_ews", label: "General / EWS (+0 yrs)", years: 0 },
  { id: "obc_ncl", label: "OBC (NCL) (+3 yrs)", years: 3 },
  { id: "sc_st", label: "SC / ST (+5 yrs)", years: 5 },
  { id: "pwbd_gen", label: "PwBD (Gen/EWS) (+10 yrs)", years: 10 },
  { id: "pwbd_obc", label: "PwBD + OBC (+13 yrs)", years: 13 },
  { id: "pwbd_scst", label: "PwBD + SC/ST (+15 yrs)", years: 15 },
];

const CATEGORY_IDS = CATEGORY_RELAXATIONS.map((cat) => cat.id);

const DEFAULT_EXAM_LIMIT = EXAM_LIMIT_PRESETS[0]!;
const DEFAULT_RELAXATION = 0;

const emptySubscribe = () => () => {};

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const clampedYear = Math.min(2100, Math.max(1900, y));
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${clampedYear}-${m}-${d}`;
}

function isValidIsoCalendarDate(iso: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return false;
  const y = Number(match[1]);
  const mo = Number(match[2]);
  const d = Number(match[3]);
  if (y < 1900 || y > 2100 || mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function formatReadableDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return iso;
  const y = Number(match[1]);
  const mo = Number(match[2]);
  const d = Number(match[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural;
}

export default function AgeCalculator() {
  const pathname = usePathname();
  const clientTodayIso = useSyncExternalStore(
    emptySubscribe,
    getLocalTodayIso,
    () => DEFAULT_SSR_TODAY
  );

  const [dobInput, setDobInput] = useState<string>(DEFAULT_DOB);
  const [customTargetDate, setCustomTargetDate] = useState<string | null>(null);
  const [minAgeInput, setMinAgeInput] = useState<string>(DEFAULT_EXAM_LIMIT.minAge);
  const [baseMaxAgeInput, setBaseMaxAgeInput] = useState<string>(DEFAULT_EXAM_LIMIT.baseMaxAge);
  const [relaxationYears, setRelaxationYears] = useState<number>(DEFAULT_RELAXATION);
  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string>("");
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasHydratedUrlRef = useRef<boolean>(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        // Strict privacy: never read personal DOB from URL parameters
        const urlTargetDate = pickIsoDateParam(sp, "as");
        const urlMinAge = pickNumericParam(sp, "min");
        const urlMaxAge = pickNumericParam(sp, "max");
        const urlCategoryId = pickEnumParam(sp, "cat", CATEGORY_IDS);

        if (urlTargetDate) setCustomTargetDate(urlTargetDate);
        if (urlMinAge !== null) setMinAgeInput(urlMinAge);
        if (urlMaxAge !== null) setBaseMaxAgeInput(urlMaxAge);
        if (urlCategoryId) {
          const matchedCat = CATEGORY_RELAXATIONS.find((cat) => cat.id === urlCategoryId);
          if (matchedCat) {
            setRelaxationYears(matchedCat.years);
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
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const targetDate = customTargetDate ?? clientTodayIso;

  const dobFieldError = !dobInput.trim()
    ? "Date of Birth is required."
    : !isValidIsoCalendarDate(dobInput)
      ? "Enter a valid Date of Birth between 1900 and 2100."
      : "";

  const targetFieldError = !targetDate.trim()
    ? "Target or exam cut-off date is required."
    : !isValidIsoCalendarDate(targetDate)
      ? "Enter a valid target or cut-off date between 1900 and 2100."
      : "";

  const individualDatesValid = !dobFieldError && !targetFieldError;
  const ageResult = individualDatesValid ? calculateExactAge(dobInput, targetDate) : null;
  const rangeError = ageResult && !ageResult.valid ? ageResult.error : "";
  const isResultValid = Boolean(ageResult && ageResult.valid);

  const minAgeCheck = parseNumericInput(minAgeInput, {
    label: "Minimum Age",
    required: true,
    allowZero: false,
    integerOnly: true,
    min: 10,
    max: 65,
  });

  const baseMaxCheck = parseNumericInput(baseMaxAgeInput, {
    label: "General Upper Age Limit",
    required: true,
    allowZero: false,
    integerOnly: true,
    min: 10,
    max: 80,
  });

  const examInputsValid = minAgeCheck.valid && baseMaxCheck.valid;
  const eligibilityResult =
    isResultValid && examInputsValid
      ? checkExamAgeEligibility({
          dobIso: dobInput,
          targetIso: targetDate,
          minAgeYears: minAgeCheck.num,
          baseMaxAgeYears: baseMaxCheck.num,
          relaxationYears,
        })
      : null;

  const eligibilityLimitError =
    eligibilityResult && !eligibilityResult.valid ? eligibilityResult.error : "";
  const isEligibilityValid = Boolean(eligibilityResult && eligibilityResult.valid);

  const matchedExamPreset = EXAM_LIMIT_PRESETS.find(
    (preset) =>
      minAgeInput.trim() === preset.minAge &&
      baseMaxAgeInput.trim() === preset.baseMaxAge
  );
  const selectedCategory =
    CATEGORY_RELAXATIONS.find((cat) => cat.years === relaxationYears) ??
    CATEGORY_RELAXATIONS[0]!;

  const validTargetDateParam = !targetFieldError ? targetDate.trim() : undefined;
  const validMinAgeParam = minAgeCheck.valid ? minAgeInput.trim() : undefined;
  const validMaxAgeParam = baseMaxCheck.valid ? baseMaxAgeInput.trim() : undefined;
  const activeCategoryId = selectedCategory.id;

  const activeUrlParams = useMemo<QueryParamMap>(
    () => ({
      as: validTargetDateParam,
      min: validMinAgeParam,
      max: validMaxAgeParam,
      cat: activeCategoryId,
    }),
    [validTargetDateParam, validMinAgeParam, validMaxAgeParam, activeCategoryId]
  );

  useEffect(() => {
    if (!hasHydratedUrlRef.current) return;
    // Strict privacy: never serialize personal DOB into URL query parameters
    syncBrowserQueryParams(activeUrlParams);
  }, [activeUrlParams]);

  const shareUrl = buildToolShareUrl(pathname || "/tools/age-calculator", activeUrlParams);

  const isLeapDayDob = dobInput.trim().endsWith("-02-29");
  const isTodaySelected = targetDate === clientTodayIso;

  const handleReset = () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setDobInput(DEFAULT_DOB);
    setCustomTargetDate(null);
    setMinAgeInput(DEFAULT_EXAM_LIMIT.minAge);
    setBaseMaxAgeInput(DEFAULT_EXAM_LIMIT.baseMaxAge);
    setRelaxationYears(DEFAULT_RELAXATION);
    setCopied(false);
    setCopyError("");
    trackToolAction("tool_reset", "age-calculator");
  };

  const buildSummaryText = (): string => {
    if (!isResultValid || !ageResult) return "";
    const birthdayLine =
      ageResult.daysUntilNextBirthday === 0
        ? "• Next Birthday: Today! 🎉"
        : `• Days Until Next Birthday: ${ageResult.daysUntilNextBirthday.toLocaleString("en-IN")} ${pluralize(ageResult.daysUntilNextBirthday, "day", "days")}`;
    const examLines =
      isEligibilityValid && eligibilityResult
        ? `\n• Exam Preset / Limits: ${matchedExamPreset ? matchedExamPreset.label : `Custom (${minAgeCheck.num}–${baseMaxCheck.num} yrs)`} | ${selectedCategory.label}\n• Effective Age Window: ${minAgeCheck.num}–${eligibilityResult.effectiveMaxAgeYears} yrs (${baseMaxCheck.num} + ${relaxationYears} = ${eligibilityResult.effectiveMaxAgeYears} yrs)\n• Eligibility Status: ${eligibilityResult.statusLabel}`
        : "";
    return `Chronological Age Summary:
• Date of Birth: ${formatReadableDate(dobInput)}
• Age As On / Cut-Off: ${formatReadableDate(targetDate)}
• Exact Age: ${ageResult.years} ${pluralize(ageResult.years, "Year", "Years")}, ${ageResult.months} ${pluralize(ageResult.months, "Month", "Months")}, ${ageResult.days} ${pluralize(ageResult.days, "Day", "Days")}
• Total Days: ${ageResult.totalDays.toLocaleString("en-IN")} days (${ageResult.totalWeeks.toLocaleString("en-IN")} weeks, ${ageResult.remainderWeekDays} days)
${birthdayLine}${examLines}
Calculated via ToolHub (${shareUrl})`;
  };

  const summaryText = buildSummaryText();
  const whatsAppUrl = summaryText ? buildWhatsAppShareUrl(summaryText) : "";

  const handleCopy = async () => {
    if (!summaryText) return;
    setCopyError("");
    const res = await copyTextSafe(summaryText);
    if (res.ok) {
      setCopied(true);
      trackToolAction("copy_result", "age-calculator");
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy age summary to clipboard.");
    }
  };

  const dobDescribedBy = dobFieldError
    ? "age-dob-error"
    : rangeError
      ? "age-range-error"
      : "age-dob-hint";

  const targetDescribedBy = targetFieldError
    ? "age-target-error"
    : rangeError
      ? "age-range-error"
      : "age-target-hint";

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <RecentToolRecorder slug="age-calculator" />

      {/* Quick Exam Cut-Off Presets */}
      <div className="mb-6">
        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Quick Indian Govt Exam Cut-Off Presets (Age As On)
        </span>
        <div className="flex flex-wrap gap-2">
          {EXAM_CUTOFF_PRESETS.map((preset) => {
            const isActive = targetDate === preset.isoDate;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setCustomTargetDate(preset.isoDate);
                  setCopyError("");
                  trackToolAction("apply_preset", "age-calculator", `cutoff_${preset.id}`);
                }}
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
          <button
            type="button"
            aria-pressed={isTodaySelected}
            onClick={() => {
              setCustomTargetDate(null);
              setCopyError("");
              trackToolAction("apply_preset", "age-calculator", "cutoff_today");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isTodaySelected
                ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
            }`}
          >
            Set to Today
          </button>
        </div>
      </div>

      {/* Date Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="age-dob" className="block text-sm font-medium text-gray-200 mb-1.5">
            Date of Birth (DOB)
          </label>
          <input
            id="age-dob"
            type="date"
            min="1900-01-01"
            max="2100-12-31"
            value={dobInput}
            onChange={(e) => {
              setDobInput(e.target.value);
              setCopyError("");
            }}
            aria-invalid={Boolean(dobFieldError || rangeError)}
            aria-describedby={dobDescribedBy}
            className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-2.5 font-mono tabular-nums text-base [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
              dobFieldError || rangeError
                ? "border-red-500 focus:border-red-500"
                : "border-gray-700 focus:border-blue-500"
            }`}
          />
          {dobFieldError ? (
            <p id="age-dob-error" role="alert" className="text-red-400 text-xs mt-1.5">
              {dobFieldError}
            </p>
          ) : (
            <p id="age-dob-hint" className="text-xs text-gray-400 mt-1.5">
              Supports calendar dates from 1900 to 2100 (including Feb 29 leap dates).
            </p>
          )}
        </div>

        <div>
          <label htmlFor="age-target" className="block text-sm font-medium text-gray-200 mb-1.5">
            Age As On / Exam Cut-Off Date
          </label>
          <input
            id="age-target"
            type="date"
            min="1900-01-01"
            max="2100-12-31"
            value={targetDate}
            onChange={(e) => {
              setCustomTargetDate(e.target.value);
              setCopyError("");
            }}
            aria-invalid={Boolean(targetFieldError || rangeError)}
            aria-describedby={targetDescribedBy}
            className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-2.5 font-mono tabular-nums text-base [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
              targetFieldError || rangeError
                ? "border-red-500 focus:border-red-500"
                : "border-gray-700 focus:border-blue-500"
            }`}
          />
          {targetFieldError ? (
            <p id="age-target-error" role="alert" className="text-red-400 text-xs mt-1.5">
              {targetFieldError}
            </p>
          ) : (
            <p id="age-target-hint" className="text-xs text-gray-400 mt-1.5">
              Select today or an official exam cut-off date (e.g., 01 Aug 2026 for UPSC/SSC).
            </p>
          )}
        </div>
      </div>

      {rangeError && (
        <div
          id="age-range-error"
          role="alert"
          className="mb-6 bg-red-950/60 border border-red-700 text-red-300 text-sm px-4 py-3 rounded-xl"
        >
          {rangeError}
        </div>
      )}

      {/* Results Panel */}
      <div
        aria-live="polite"
        className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span className="text-xs uppercase tracking-wider text-gray-400">
            Exact Chronological Age
          </span>
          {isResultValid && (
            <span className="text-xs font-mono tabular-nums text-blue-400">
              {formatReadableDate(dobInput)} → {formatReadableDate(targetDate)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="text-2xl sm:text-4xl font-extrabold text-blue-400 font-mono tabular-nums">
            {isResultValid && ageResult
              ? `${ageResult.years} ${pluralize(ageResult.years, "Year", "Years")}, ${ageResult.months} ${pluralize(ageResult.months, "Month", "Months")}, ${ageResult.days} ${pluralize(ageResult.days, "Day", "Days")}`
              : "—"}
          </div>
          {isResultValid && ageResult && ageResult.daysUntilNextBirthday === 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-950/70 border border-green-700 text-green-300">
              <span aria-hidden="true">🎉</span> Next birthday today!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-4 border-t border-gray-800">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Total Months</span>
            <span className="text-base sm:text-lg font-bold text-white font-mono tabular-nums">
              {isResultValid && ageResult
                ? `${ageResult.totalMonthsApprox.toLocaleString("en-IN")} ${pluralize(ageResult.totalMonthsApprox, "month", "months")}`
                : "—"}
            </span>
            {isResultValid && ageResult && (
              <span className="block text-xs text-gray-400 mt-0.5 tabular-nums">
                + {ageResult.days} {pluralize(ageResult.days, "day", "days")}
              </span>
            )}
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Total Weeks + Days</span>
            <span className="text-base sm:text-lg font-bold text-white font-mono tabular-nums">
              {isResultValid && ageResult
                ? `${ageResult.totalWeeks.toLocaleString("en-IN")} ${pluralize(ageResult.totalWeeks, "wk", "wks")} + ${ageResult.remainderWeekDays} ${pluralize(ageResult.remainderWeekDays, "day", "days")}`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Total Days</span>
            <span className="text-base sm:text-lg font-bold text-yellow-300 font-mono tabular-nums">
              {isResultValid && ageResult
                ? `${ageResult.totalDays.toLocaleString("en-IN")} ${pluralize(ageResult.totalDays, "day", "days")}`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5">
            <span className="block text-xs text-gray-400 mb-0.5">Total Hours</span>
            <span className="text-base sm:text-lg font-bold text-white font-mono tabular-nums">
              {isResultValid && ageResult
                ? `${ageResult.totalHours.toLocaleString("en-IN")} hrs`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-3.5 sm:col-span-2 lg:col-span-2">
            <span className="block text-xs text-gray-400 mb-0.5">
              Days Until Next Birthday
            </span>
            {isResultValid && ageResult ? (
              ageResult.daysUntilNextBirthday === 0 ? (
                <span className="inline-flex items-center gap-1.5 text-base sm:text-lg font-bold text-green-400">
                  <span aria-hidden="true">🎂</span> Next birthday today! (0 days)
                </span>
              ) : (
                <span className="text-base sm:text-lg font-bold text-green-400 font-mono tabular-nums">
                  {ageResult.daysUntilNextBirthday.toLocaleString("en-IN")}{" "}
                  {pluralize(ageResult.daysUntilNextBirthday, "day", "days")} remaining
                </span>
              )
            ) : (
              <span className="text-base sm:text-lg font-bold text-white font-mono">—</span>
            )}
          </div>
        </div>

        {isResultValid && isLeapDayDob && (
          <p className="mt-3 text-xs text-gray-400 leading-relaxed">
            <strong className="text-gray-300">Leap-Day Note (29 Feb):</strong> In non-leap years,
            next birthday countdown rolls forward to 1 March while exact leap-day chronological
            intervals count every 29 February accurately.
          </p>
        )}
      </div>

      {/* Government Exam Category Age & Eligibility Checker */}
      <section
        aria-labelledby="exam-eligibility-heading"
        className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
          <div>
            <h2
              id="exam-eligibility-heading"
              className="text-base sm:text-lg font-bold text-white"
            >
              Government Exam Category Age &amp; Eligibility Checker
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Verify your exact age on the selected cut-off date against exam limits and category relaxations.
            </p>
          </div>
          {examInputsValid && (
            <span className="text-xs font-mono tabular-nums text-blue-300 bg-blue-950/60 border border-blue-800/60 px-2.5 py-1 rounded-lg">
              Effective Limit: {baseMaxCheck.num} + {relaxationYears} ={" "}
              {baseMaxCheck.num + relaxationYears} yrs
            </span>
          )}
        </div>

        {/* Quick Exam Limit Presets */}
        <div className="mb-4">
          <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Quick Exam Limit Presets
          </span>
          <div className="flex flex-wrap gap-2">
            {EXAM_LIMIT_PRESETS.map((preset) => {
              const isActive =
                minAgeInput.trim() === preset.minAge &&
                baseMaxAgeInput.trim() === preset.baseMaxAge;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setMinAgeInput(preset.minAge);
                    setBaseMaxAgeInput(preset.baseMaxAge);
                    setCopyError("");
                    trackToolAction("apply_preset", "age-calculator", `exam_${preset.id}`);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive
                      ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                      : "bg-gray-900 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Relaxation Selector */}
        <div className="mb-4">
          <span
            id="age-category-relaxation-label"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
          >
            Category Age Relaxation (Central Govt Norms)
          </span>
          <div
            role="group"
            aria-labelledby="age-category-relaxation-label"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
          >
            {CATEGORY_RELAXATIONS.map((cat) => {
              const isActive = relaxationYears === cat.years;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setRelaxationYears(cat.years);
                    setCopyError("");
                    trackToolAction("apply_preset", "age-calculator", `category_${cat.id}`);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-medium text-left border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 tabular-nums ${
                    isActive
                      ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                      : "bg-gray-900 border-gray-800 text-gray-300 hover:border-blue-500/60 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Customizable Min & General Upper Age Limits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label
              htmlFor="exam-min-age"
              className="block text-xs sm:text-sm font-medium text-gray-200 mb-1.5"
            >
              Minimum Age Limit (Years)
            </label>
            <input
              id="exam-min-age"
              type="text"
              inputMode="numeric"
              value={minAgeInput}
              onChange={(e) => {
                setMinAgeInput(e.target.value);
                setCopyError("");
              }}
              placeholder="e.g. 21"
              aria-invalid={Boolean(minAgeCheck.error)}
              aria-describedby={minAgeCheck.error ? "exam-min-age-error" : "exam-min-age-hint"}
              className={`w-full bg-gray-900 border text-white rounded-xl px-4 py-2 font-mono tabular-nums text-sm sm:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                minAgeCheck.error
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
            {minAgeCheck.error ? (
              <p id="exam-min-age-error" role="alert" className="text-red-400 text-xs mt-1">
                {minAgeCheck.error}
              </p>
            ) : (
              <p id="exam-min-age-hint" className="text-xs text-gray-400 mt-1 tabular-nums">
                Whole number between 10 and 65 years.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="exam-max-age"
              className="block text-xs sm:text-sm font-medium text-gray-200 mb-1.5"
            >
              General Upper Age Limit (Years)
            </label>
            <input
              id="exam-max-age"
              type="text"
              inputMode="numeric"
              value={baseMaxAgeInput}
              onChange={(e) => {
                setBaseMaxAgeInput(e.target.value);
                setCopyError("");
              }}
              placeholder="e.g. 32"
              aria-invalid={Boolean(baseMaxCheck.error || eligibilityLimitError)}
              aria-describedby={
                baseMaxCheck.error
                  ? "exam-max-age-error"
                  : eligibilityLimitError
                    ? "exam-limit-error"
                    : "exam-max-age-hint"
              }
              className={`w-full bg-gray-900 border text-white rounded-xl px-4 py-2 font-mono tabular-nums text-sm sm:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors ${
                baseMaxCheck.error || eligibilityLimitError
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
            />
            {baseMaxCheck.error ? (
              <p id="exam-max-age-error" role="alert" className="text-red-400 text-xs mt-1">
                {baseMaxCheck.error}
              </p>
            ) : (
              <p id="exam-max-age-hint" className="text-xs text-gray-400 mt-1 tabular-nums">
                Base unreserved upper limit (up to 80) before +{relaxationYears}y relaxation.
              </p>
            )}
          </div>
        </div>

        {/* Verdict Banner */}
        <div aria-live="polite">
          {eligibilityLimitError ? (
            <div
              id="exam-limit-error"
              role="alert"
              className="bg-red-950/60 border border-red-700 text-red-300 text-xs sm:text-sm px-4 py-3 rounded-xl"
            >
              {eligibilityLimitError}
            </div>
          ) : isEligibilityValid && eligibilityResult ? (
            <div
              className={`rounded-xl border p-4 ${
                !eligibilityResult.eligible
                  ? "bg-red-950/60 border-red-700"
                  : eligibilityResult.isExactUpperBoundary
                    ? "bg-amber-950/60 border-amber-700"
                    : "bg-green-950/60 border-green-700"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    !eligibilityResult.eligible
                      ? "bg-red-900/90 border-red-600 text-red-200"
                      : eligibilityResult.isExactUpperBoundary
                        ? "bg-amber-900/90 border-amber-600 text-amber-200"
                        : "bg-green-900/90 border-green-600 text-green-200"
                  }`}
                >
                  {eligibilityResult.statusLabel}
                </span>

                <span className="text-xs font-mono tabular-nums text-gray-200">
                  Allowed Window: {minAgeCheck.num}–{eligibilityResult.effectiveMaxAgeYears} yrs (
                  {baseMaxCheck.num} + {relaxationYears} ={" "}
                  {eligibilityResult.effectiveMaxAgeYears} yrs)
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed tabular-nums">
                {eligibilityResult.reason}
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-gray-800 bg-gray-900/70 px-4 py-3 text-xs sm:text-sm text-gray-400">
              {!isResultValid
                ? "Enter a valid Date of Birth and Cut-Off Date above to evaluate exam age eligibility."
                : "Correct the minimum or upper age limit fields above to evaluate exam eligibility."}
            </div>
          )}
        </div>
      </section>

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
            disabled={!isResultValid}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isResultValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed"
            }`}
          >
            {copied ? "✓ Copied Age Summary" : "📋 Copy Age Summary"}
          </button>

          {isResultValid && whatsAppUrl ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackToolAction("share_whatsapp", "age-calculator")}
              aria-label="Share on WhatsApp — age and exam eligibility summary (opens in new tab)"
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
              Age summary copied to clipboard.
            </span>
          )}
        </div>

        <span className="text-xs text-gray-400">Calculated locally in browser</span>
      </div>
    </div>
  );
}
