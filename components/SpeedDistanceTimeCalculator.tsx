"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { parseNumericInput, isSafeValue } from "@/lib/validation";
import { formatAdaptiveIn, copyTextSafe, buildWhatsAppShareUrl } from "@/lib/format";
import {
  SPEED_UNITS,
  toKm,
  speedToKmh,
  formatDurationParts,
  type SdtMode,
  type SdtDistanceUnit,
  type SdtSpeedUnit,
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

const SDT_MODES: readonly SdtMode[] = ["speed", "distance", "time"];
const SDT_DISTANCE_UNITS: readonly SdtDistanceUnit[] = ["km", "miles", "meters"];
const SDT_SPEED_UNITS: readonly SdtSpeedUnit[] = ["kmh", "mph", "ms", "knot"];

interface SdtPreset {
  label: string;
  mode: SdtMode;
  distance: string;
  distanceUnit: SdtDistanceUnit;
  speed: string;
  speedUnit: SdtSpeedUnit;
  timeHours: string;
  timeMinutes: string;
  timeSeconds: string;
}

const SDT_PRESETS: SdtPreset[] = [
  {
    label: "City Drive",
    mode: "time",
    distance: "20",
    distanceUnit: "km",
    speed: "30",
    speedUnit: "kmh",
    timeHours: "0",
    timeMinutes: "40",
    timeSeconds: "0",
  },
  {
    label: "Highway Cruise",
    mode: "distance",
    distance: "270",
    distanceUnit: "km",
    speed: "90",
    speedUnit: "kmh",
    timeHours: "3",
    timeMinutes: "0",
    timeSeconds: "0",
  },
  {
    label: "100m Sprint",
    mode: "speed",
    distance: "100",
    distanceUnit: "meters",
    speed: "36",
    speedUnit: "kmh",
    timeHours: "0",
    timeMinutes: "0",
    timeSeconds: "10",
  },
];

export default function SpeedDistanceTimeCalculator() {
  const pathname = usePathname();
  const [mode, setMode] = useState<SdtMode>("speed");

  // Inputs
  const [distance, setDistance] = useState<string>("100");
  const [distanceUnit, setDistanceUnit] = useState<SdtDistanceUnit>("km");

  const [timeHours, setTimeHours] = useState<string>("1");
  const [timeMinutes, setTimeMinutes] = useState<string>("30");
  const [timeSeconds, setTimeSeconds] = useState<string>("0");

  const [speed, setSpeed] = useState<string>("60");
  const [speedUnit, setSpeedUnit] = useState<SdtSpeedUnit>("kmh");

  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string>("");

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasHydratedUrlRef = useRef<boolean>(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        const urlMode = pickEnumParam(sp, "mode", SDT_MODES);
        const urlDist = pickNumericParam(sp, "d");
        const urlDistUnit = pickEnumParam(sp, "du", SDT_DISTANCE_UNITS);
        const urlSpeed = pickNumericParam(sp, "s");
        const urlSpeedUnit = pickEnumParam(sp, "su", SDT_SPEED_UNITS);
        const urlHours = pickNumericParam(sp, "h");
        const urlMins = pickNumericParam(sp, "m");
        const urlSecs = pickNumericParam(sp, "sec");

        if (urlMode) setMode(urlMode);
        if (urlDist !== null) setDistance(urlDist);
        if (urlDistUnit) setDistanceUnit(urlDistUnit);
        if (urlSpeed !== null) setSpeed(urlSpeed);
        if (urlSpeedUnit) setSpeedUnit(urlSpeedUnit);
        if (urlHours !== null) setTimeHours(urlHours);
        if (urlMins !== null) setTimeMinutes(urlMins);
        if (urlSecs !== null) setTimeSeconds(urlSecs);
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

  // Shared validation
  const distCheck = parseNumericInput(distance, {
    label: "Distance",
    required: true,
    allowZero: true,
  });
  const speedCheck = parseNumericInput(speed, {
    label: "Speed",
    required: true,
    allowZero: true,
  });
  const hoursCheck = parseNumericInput(timeHours, {
    label: "Hours",
    required: true,
    allowZero: true,
  });
  const minsCheck = parseNumericInput(timeMinutes, {
    label: "Minutes",
    required: true,
    allowZero: true,
    integerOnly: true,
    min: 0,
    max: 59,
  });
  const secsCheck = parseNumericInput(timeSeconds, {
    label: "Seconds",
    required: false,
    allowZero: true,
    min: 0,
    max: 59,
  });

  const isSecsValid = secsCheck.empty || secsCheck.valid;
  const secsValue = secsCheck.empty ? 0 : secsCheck.num;

  let resultDisplay = "—";
  let secondaryDisplay = "";
  let formulaDisplay = "";
  let calcError = "";
  let isResultValid = false;

  // Track division-by-zero offending field highlighting
  let durationZeroError = "";
  let speedZeroError = "";

  if (mode === "speed") {
    if (!distCheck.valid) {
      calcError = distCheck.error;
    } else if (!hoursCheck.valid) {
      calcError = hoursCheck.error;
    } else if (!minsCheck.valid) {
      calcError = minsCheck.error;
    } else if (!isSecsValid) {
      calcError = secsCheck.error;
    } else {
      const totalHours = hoursCheck.num + minsCheck.num / 60 + secsValue / 3600;
      if (!isSafeValue(totalHours)) {
        calcError = "Duration value exceeds supported calculation range.";
      } else if (totalHours <= 0) {
        durationZeroError = "Total duration must be greater than zero to calculate speed.";
        calcError = durationZeroError;
      } else {
        const km = toKm(distCheck.num, distanceUnit);
        if (!isSafeValue(km)) {
          calcError = "Distance value exceeds supported calculation range.";
        } else {
          const calcKmh = km / totalHours;
          const calcMph = calcKmh / SPEED_UNITS.mph.kmhPerUnit;
          const calcMs = calcKmh / SPEED_UNITS.ms.kmhPerUnit;
          const calcKnots = calcKmh / SPEED_UNITS.knot.kmhPerUnit;

          if (
            !isSafeValue(calcKmh) ||
            !isSafeValue(calcMph) ||
            !isSafeValue(calcMs) ||
            !isSafeValue(calcKnots)
          ) {
            calcError = "Calculated speed exceeds supported calculation range.";
          } else {
            isResultValid = true;
            resultDisplay = `${formatAdaptiveIn(calcKmh)} km/h`;
            secondaryDisplay = `Equivalent to ${formatAdaptiveIn(calcMph)} mph · ${formatAdaptiveIn(calcMs)} m/s · ${formatAdaptiveIn(calcKnots)} kn`;
            formulaDisplay = `Speed = Distance ÷ Time = ${formatAdaptiveIn(km)} km ÷ ${formatAdaptiveIn(totalHours)} hours`;
          }
        }
      }
    }
  } else if (mode === "distance") {
    if (!speedCheck.valid) {
      calcError = speedCheck.error;
    } else if (!hoursCheck.valid) {
      calcError = hoursCheck.error;
    } else if (!minsCheck.valid) {
      calcError = minsCheck.error;
    } else if (!isSecsValid) {
      calcError = secsCheck.error;
    } else {
      const totalHours = hoursCheck.num + minsCheck.num / 60 + secsValue / 3600;
      if (!isSafeValue(totalHours)) {
        calcError = "Duration value exceeds supported calculation range.";
      } else {
        const kmh = speedToKmh(speedCheck.num, speedUnit);
        if (!isSafeValue(kmh)) {
          calcError = "Speed value exceeds supported calculation range.";
        } else {
          const calcKm = kmh * totalHours;
          const calcMiles = calcKm / 1.609344;
          const calcMeters = calcKm * 1000;

          if (
            !isSafeValue(calcKm) ||
            !isSafeValue(calcMiles) ||
            !isSafeValue(calcMeters)
          ) {
            calcError = "Calculated distance exceeds supported calculation range.";
          } else {
            isResultValid = true;
            resultDisplay = `${formatAdaptiveIn(calcKm)} km`;
            secondaryDisplay = `Equivalent to ${formatAdaptiveIn(calcMiles)} miles (${formatAdaptiveIn(calcMeters)} meters)`;
            formulaDisplay = `Distance = Speed × Time = ${formatAdaptiveIn(kmh)} km/h × ${formatAdaptiveIn(totalHours)} hours`;
          }
        }
      }
    }
  } else if (mode === "time") {
    if (!distCheck.valid) {
      calcError = distCheck.error;
    } else if (!speedCheck.valid) {
      calcError = speedCheck.error;
    } else if (speedCheck.num <= 0) {
      speedZeroError = "Speed must be greater than zero to calculate travel time.";
      calcError = speedZeroError;
    } else {
      const km = toKm(distCheck.num, distanceUnit);
      const kmh = speedToKmh(speedCheck.num, speedUnit);
      if (!isSafeValue(km)) {
        calcError = "Distance value exceeds supported calculation range.";
      } else if (!isSafeValue(kmh)) {
        calcError = "Speed value exceeds supported calculation range.";
      } else {
        const totalHours = km / kmh;
        const totalSeconds = totalHours * 3600;

        if (!isSafeValue(totalHours) || !isSafeValue(totalSeconds)) {
          calcError = "Calculated time exceeds supported calculation range.";
        } else {
          const duration = formatDurationParts(totalSeconds);
          if (!isSafeValue(duration.decimalHours) || !isSafeValue(duration.roundedSeconds)) {
            calcError = "Calculated time exceeds supported calculation range.";
          } else {
            isResultValid = true;
            resultDisplay = totalSeconds === 0 ? "0 sec" : duration.display;
            secondaryDisplay = `Total: ${formatAdaptiveIn(duration.decimalHours)} decimal hours (${formatAdaptiveIn(duration.roundedSeconds)} seconds)`;
            formulaDisplay = `Time = Distance ÷ Speed = ${formatAdaptiveIn(km)} km ÷ ${formatAdaptiveIn(kmh)} km/h`;
          }
        }
      }
    }
  }

  const distFieldError = mode !== "distance" ? distCheck.error : "";
  const speedFieldError =
    mode !== "speed" ? speedCheck.error || speedZeroError : "";
  const hoursFieldError =
    mode !== "time" ? hoursCheck.error || (durationZeroError ? " " : "") : "";
  const minsFieldError =
    mode !== "time" ? minsCheck.error || (durationZeroError ? " " : "") : "";
  const secsFieldError =
    mode !== "time" ? secsCheck.error || (durationZeroError ? " " : "") : "";

  const validDistParam = distCheck.valid ? distance.trim() : undefined;
  const validSpeedParam = speedCheck.valid && !speedZeroError ? speed.trim() : undefined;
  const validHoursParam = hoursCheck.valid ? timeHours.trim() : undefined;
  const validMinsParam = minsCheck.valid ? timeMinutes.trim() : undefined;
  const validSecsParam = secsCheck.valid ? timeSeconds.trim() : undefined;

  const activeUrlParams = useMemo<QueryParamMap>(() => {
    if (mode === "speed") {
      return {
        mode: "speed",
        d: validDistParam,
        du: distanceUnit,
        h: validHoursParam,
        m: validMinsParam,
        sec: validSecsParam,
      };
    }
    if (mode === "distance") {
      return {
        mode: "distance",
        s: validSpeedParam,
        su: speedUnit,
        h: validHoursParam,
        m: validMinsParam,
        sec: validSecsParam,
      };
    }
    return {
      mode: "time",
      d: validDistParam,
      du: distanceUnit,
      s: validSpeedParam,
      su: speedUnit,
    };
  }, [
    mode,
    validDistParam,
    distanceUnit,
    validSpeedParam,
    speedUnit,
    validHoursParam,
    validMinsParam,
    validSecsParam,
  ]);

  useEffect(() => {
    if (!hasHydratedUrlRef.current) return;
    syncBrowserQueryParams(activeUrlParams);
  }, [activeUrlParams]);

  const shareUrl = buildToolShareUrl(
    pathname || "/tools/speed-distance-time",
    activeUrlParams
  );

  const handlePreset = (preset: SdtPreset) => {
    setMode(preset.mode);
    setDistance(preset.distance);
    setDistanceUnit(preset.distanceUnit);
    setSpeed(preset.speed);
    setSpeedUnit(preset.speedUnit);
    setTimeHours(preset.timeHours);
    setTimeMinutes(preset.timeMinutes);
    setTimeSeconds(preset.timeSeconds);
  };

  const handleReset = () => {
    clearCopyTimer();
    setMode("speed");
    setDistance("100");
    setDistanceUnit("km");
    setTimeHours("1");
    setTimeMinutes("30");
    setTimeSeconds("0");
    setSpeed("60");
    setSpeedUnit("kmh");
    setCopied(false);
    setCopyError("");
  };

  const resultSummaryText = (() => {
    if (!isResultValid) return "";
    const modeLabel = mode.charAt(0).toUpperCase() + mode.slice(1);
    return [
      `Calculated ${modeLabel}: ${resultDisplay}`,
      secondaryDisplay,
      formulaDisplay,
      `Calculated via ToolHub (${shareUrl})`,
    ]
      .filter(Boolean)
      .join("\n");
  })();

  const handleCopyResult = async () => {
    if (!resultSummaryText) return;

    clearCopyTimer();
    const res = await copyTextSafe(resultSummaryText);
    if (res.ok) {
      setCopied(true);
      setCopyError("");
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2200);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy result to clipboard.");
      copyTimerRef.current = setTimeout(() => {
        setCopyError("");
        copyTimerRef.current = null;
      }, 5000);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-xl">
      <RecentToolRecorder slug="speed-distance-time" />
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
          Speed, Distance &amp; Time Calculator
        </h2>
        <p className="text-gray-400 text-sm">
          Select what you want to calculate, enter the two known values, and get instant results with formulas.
        </p>
      </div>

      {/* Mode Selector Tabs */}
      <div
        role="tablist"
        aria-label="Calculation mode"
        className="grid grid-cols-3 gap-2 p-1.5 bg-gray-950 rounded-xl mb-5 border border-gray-800"
      >
        {[
          { id: "speed" as SdtMode, label: "Calculate Speed" },
          { id: "distance" as SdtMode, label: "Calculate Distance" },
          { id: "time" as SdtMode, label: "Calculate Time" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`py-2.5 px-3 rounded-lg text-xs md:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              mode === tab.id
                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                : "text-gray-300 hover:text-white hover:bg-gray-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs text-gray-400 font-medium">Quick presets:</span>
        {SDT_PRESETS.map((preset) => {
          const isActive =
            mode === preset.mode &&
            distance.trim() === preset.distance &&
            distanceUnit === preset.distanceUnit &&
            speed.trim() === preset.speed &&
            speedUnit === preset.speedUnit &&
            timeHours.trim() === preset.timeHours &&
            timeMinutes.trim() === preset.timeMinutes &&
            (timeSeconds.trim() || "0") === preset.timeSeconds;
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => handlePreset(preset)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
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

      {/* Inputs Section */}
      <div className="space-y-4 mb-6">
        {/* Distance Input (shown for Speed and Time calculation) */}
        {mode !== "distance" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2">
                <label htmlFor="calc-dist" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Distance
                </label>
                <input
                  id="calc-dist"
                  type="text"
                  inputMode="decimal"
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
                  placeholder="e.g. 100"
                  aria-invalid={Boolean(distFieldError)}
                  aria-describedby={distFieldError ? "calc-dist-error" : undefined}
                  className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                    distFieldError
                      ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                      : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
                  }`}
                />
              </div>
              <div>
                <label htmlFor="dist-unit" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Unit
                </label>
                <select
                  id="dist-unit"
                  value={distanceUnit}
                  onChange={(e) => setDistanceUnit(e.target.value as SdtDistanceUnit)}
                  className="w-full bg-gray-950 border border-gray-700 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
                >
                  <option value="km">Kilometers (km)</option>
                  <option value="miles">Miles (mi)</option>
                  <option value="meters">Meters (m)</option>
                </select>
              </div>
            </div>
            <div className="min-h-[1.25rem] mt-1">
              {distFieldError && (
                <p id="calc-dist-error" className="text-red-400 text-xs">
                  {distFieldError}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Speed Input (shown for Distance and Time calculation) */}
        {mode !== "speed" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2">
                <label htmlFor="calc-speed" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Speed
                </label>
                <input
                  id="calc-speed"
                  type="text"
                  inputMode="decimal"
                  value={speed}
                  onChange={(e) => setSpeed(e.target.value)}
                  placeholder="e.g. 60"
                  aria-invalid={Boolean(speedFieldError)}
                  aria-describedby={speedFieldError ? "calc-speed-error" : undefined}
                  className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                    speedFieldError
                      ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                      : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
                  }`}
                />
              </div>
              <div>
                <label htmlFor="speed-unit-select" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Unit
                </label>
                <select
                  id="speed-unit-select"
                  value={speedUnit}
                  onChange={(e) => setSpeedUnit(e.target.value as SdtSpeedUnit)}
                  className="w-full bg-gray-950 border border-gray-700 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
                >
                  <option value="kmh">km/h (Kilometers per hour)</option>
                  <option value="mph">mph (Miles per hour)</option>
                  <option value="ms">m/s (Meters per second)</option>
                  <option value="knot">kn (Knots)</option>
                </select>
              </div>
            </div>
            <div className="min-h-[1.25rem] mt-1">
              {speedFieldError && (
                <p id="calc-speed-error" className="text-red-400 text-xs">
                  {speedFieldError}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Time Input (shown for Speed and Distance calculation) */}
        {mode !== "time" && (
          <fieldset>
            <legend className="block text-sm font-medium text-gray-300 mb-1.5">
              Duration / Time
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="calc-hours" className="sr-only">
                  Hours
                </label>
                <div className="relative">
                  <input
                    id="calc-hours"
                    type="text"
                    inputMode="decimal"
                    value={timeHours}
                    onChange={(e) => setTimeHours(e.target.value)}
                    placeholder="0"
                    aria-invalid={Boolean(hoursFieldError)}
                    aria-describedby={
                      hoursCheck.error
                        ? "calc-hours-error"
                        : durationZeroError
                        ? "sdt-error-alert"
                        : undefined
                    }
                    className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-20 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                      hoursFieldError
                        ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                        : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
                  >
                    hours
                  </span>
                </div>
                <div className="min-h-[1.25rem] mt-1">
                  {hoursCheck.error && (
                    <p id="calc-hours-error" className="text-red-400 text-xs">
                      {hoursCheck.error}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="calc-minutes" className="sr-only">
                  Minutes
                </label>
                <div className="relative">
                  <input
                    id="calc-minutes"
                    type="text"
                    inputMode="numeric"
                    value={timeMinutes}
                    onChange={(e) => setTimeMinutes(e.target.value)}
                    placeholder="0"
                    aria-invalid={Boolean(minsFieldError)}
                    aria-describedby={
                      minsCheck.error
                        ? "calc-minutes-error"
                        : durationZeroError
                        ? "sdt-error-alert"
                        : undefined
                    }
                    className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-20 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                      minsFieldError
                        ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                        : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
                  >
                    minutes
                  </span>
                </div>
                <div className="min-h-[1.25rem] mt-1">
                  {minsCheck.error && (
                    <p id="calc-minutes-error" className="text-red-400 text-xs">
                      {minsCheck.error}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="calc-seconds" className="sr-only">
                  Seconds (optional)
                </label>
                <div className="relative">
                  <input
                    id="calc-seconds"
                    type="text"
                    inputMode="decimal"
                    value={timeSeconds}
                    onChange={(e) => setTimeSeconds(e.target.value)}
                    placeholder="0"
                    aria-invalid={Boolean(secsFieldError)}
                    aria-describedby={
                      secsCheck.error
                        ? "calc-seconds-error"
                        : durationZeroError
                        ? "sdt-error-alert"
                        : undefined
                    }
                    className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-24 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                      secsFieldError
                        ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                        : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
                  >
                    sec (opt)
                  </span>
                </div>
                <div className="min-h-[1.25rem] mt-1">
                  {secsCheck.error && (
                    <p id="calc-seconds-error" className="text-red-400 text-xs">
                      {secsCheck.error}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </fieldset>
        )}
      </div>

      {/* Distinct Validation & Division-by-Zero Alert Box */}
      {calcError && (
        <div
          id="sdt-error-alert"
          role="alert"
          className="mb-4 bg-red-950/60 border border-red-800 text-red-300 text-sm px-4 py-3 rounded-xl"
        >
          {calcError}
        </div>
      )}

      {/* Result Card */}
      <div
        aria-live="polite"
        className="bg-gradient-to-br from-blue-950/50 to-gray-950 border border-blue-800/40 rounded-xl p-6"
      >
        <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">
          Calculated {mode.charAt(0).toUpperCase() + mode.slice(1)}
        </div>
        <div className="text-3xl md:text-4xl font-extrabold text-white font-mono tabular-nums mb-2">
          {resultDisplay}
        </div>
        {isResultValid && secondaryDisplay && (
          <div className="text-sm text-gray-300 tabular-nums mb-3">{secondaryDisplay}</div>
        )}
        {isResultValid && formulaDisplay && (
          <div className="text-xs text-gray-300 font-mono tabular-nums bg-gray-950/60 rounded-lg p-2.5 border border-gray-800">
            {formulaDisplay}
          </div>
        )}

        {isResultValid && (mode === "distance" || mode === "time") && (
          <div className="mt-4 pt-3 border-t border-blue-900/40">
            <Link
              href="/tools/fuel-cost-calculator"
              className="inline-flex items-center text-xs sm:text-sm font-medium text-blue-300 hover:text-blue-200 underline underline-offset-4 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Calculate fuel cost for this trip →
            </Link>
          </div>
        )}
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
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!isResultValid}
            onClick={handleCopyResult}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isResultValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800/60 text-gray-400 cursor-not-allowed"
            }`}
          >
            {copied ? (
              <>
                <span aria-hidden="true" className="text-green-300">
                  ✓
                </span>{" "}
                Result Copied
              </>
            ) : (
              <>
                <span aria-hidden="true">📋</span> Copy Result
              </>
            )}
          </button>

          {isResultValid && resultSummaryText ? (
            <a
              href={buildWhatsAppShareUrl(resultSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp — speed distance time result (opens in new tab)"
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
      </div>

      {/* Running pace note & computation disclaimer */}
      <div className="mt-5 pt-4 border-t border-gray-800 text-xs text-gray-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span>
          <strong className="text-gray-300">Note:</strong> This tool calculates average speed (e.g. km/h or mph). It does not compute running pace in minutes per kilometer (min/km) or minutes per mile.
        </span>
        <span className="text-gray-400 whitespace-nowrap">Calculated locally in browser</span>
      </div>
    </div>
  );
}
