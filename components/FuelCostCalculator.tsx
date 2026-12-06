"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { parseNumericInput, isSafeValue } from "@/lib/validation";
import {
  formatInr2,
  formatInrRounded,
  formatAdaptiveIn,
  copyTextSafe,
  buildWhatsAppShareUrl,
} from "@/lib/format";
import { calculateFuelTrip, type FuelType } from "@/lib/calculators";
import { trackToolAction } from "@/lib/analytics";
import {
  buildToolShareUrl,
  pickBoolParam,
  pickEnumParam,
  pickNumericParam,
  readInitialSearchParams,
  syncBrowserQueryParams,
  type QueryParamMap,
} from "@/lib/urlState";
import RecentToolRecorder from "@/components/RecentToolRecorder";

interface FuelConfig {
  label: string;
  emoji: string;
  unitSingular: string;
  unitPlural: string;
  priceUnit: string;
  priceDenominator: string;
  efficiencyUnit: string;
  defaultPrice: string;
  defaultEfficiency: string;
  consumptionLabel: string;
}

const FUEL_TYPES: FuelType[] = ["petrol", "diesel", "cng", "ev"];

const FUEL_CONFIGS: Record<FuelType, FuelConfig> = {
  petrol: {
    label: "Petrol",
    emoji: "⛽",
    unitSingular: "litre",
    unitPlural: "litres",
    priceUnit: "₹ / litre",
    priceDenominator: "litre",
    efficiencyUnit: "km / litre",
    defaultPrice: "102",
    defaultEfficiency: "16",
    consumptionLabel: "Total Petrol Needed",
  },
  diesel: {
    label: "Diesel",
    emoji: "🛢️",
    unitSingular: "litre",
    unitPlural: "litres",
    priceUnit: "₹ / litre",
    priceDenominator: "litre",
    efficiencyUnit: "km / litre",
    defaultPrice: "88",
    defaultEfficiency: "20",
    consumptionLabel: "Total Diesel Needed",
  },
  cng: {
    label: "CNG",
    emoji: "💨",
    unitSingular: "kg",
    unitPlural: "kg",
    priceUnit: "₹ / kg",
    priceDenominator: "kg",
    efficiencyUnit: "km / kg",
    defaultPrice: "82",
    defaultEfficiency: "24",
    consumptionLabel: "Total CNG Needed",
  },
  ev: {
    label: "Electric (EV)",
    emoji: "⚡",
    unitSingular: "kWh (unit)",
    unitPlural: "kWh (units)",
    priceUnit: "₹ / kWh",
    priceDenominator: "kWh",
    efficiencyUnit: "km / kWh",
    defaultPrice: "9",
    defaultEfficiency: "7",
    consumptionLabel: "Total Electricity Needed",
  },
};

type FuelInputsByType = Record<FuelType, { efficiency: string; price: string }>;

const createDefaultFuelInputs = (): FuelInputsByType => ({
  petrol: {
    efficiency: FUEL_CONFIGS.petrol.defaultEfficiency,
    price: FUEL_CONFIGS.petrol.defaultPrice,
  },
  diesel: {
    efficiency: FUEL_CONFIGS.diesel.defaultEfficiency,
    price: FUEL_CONFIGS.diesel.defaultPrice,
  },
  cng: {
    efficiency: FUEL_CONFIGS.cng.defaultEfficiency,
    price: FUEL_CONFIGS.cng.defaultPrice,
  },
  ev: {
    efficiency: FUEL_CONFIGS.ev.defaultEfficiency,
    price: FUEL_CONFIGS.ev.defaultPrice,
  },
});

const VEHICLE_PRESETS: { label: string; fuelType: FuelType; efficiency: string }[] = [
  { label: "Bike 50 km/L", fuelType: "petrol", efficiency: "50" },
  { label: "Car 16 km/L", fuelType: "petrol", efficiency: "16" },
  { label: "Diesel 20 km/L", fuelType: "diesel", efficiency: "20" },
  { label: "CNG 24 km/kg", fuelType: "cng", efficiency: "24" },
  { label: "EV 7 km/kWh", fuelType: "ev", efficiency: "7" },
];

const HIGHWAY_ROUTE_PRESETS: { label: string; distance: string; numKm: number }[] = [
  { label: "Bangalore–Mysore 145 km", distance: "145", numKm: 145 },
  { label: "Mumbai–Pune 150 km", distance: "150", numKm: 150 },
  { label: "Delhi–Agra 230 km", distance: "230", numKm: 230 },
  { label: "Chennai–Pondicherry 155 km", distance: "155", numKm: 155 },
  { label: "Hyderabad–Tirupati 560 km", distance: "560", numKm: 560 },
];

export interface FuelCostCalculatorProps {
  initialDistance?: string;
}

export default function FuelCostCalculator({
  initialDistance = "100",
}: FuelCostCalculatorProps) {
  const [prevInitialDistance, setPrevInitialDistance] =
    useState<string>(initialDistance);
  const [fuelType, setFuelType] = useState<FuelType>("petrol");
  const [fuelInputs, setFuelInputs] = useState<FuelInputsByType>(createDefaultFuelInputs);
  const [distance, setDistance] = useState<string>(initialDistance);
  const [isRoundTrip, setIsRoundTrip] = useState<boolean>(false);
  const [passengers, setPassengers] = useState<string>("1");
  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string>("");

  if (prevInitialDistance !== initialDistance) {
    setPrevInitialDistance(initialDistance);
    setDistance(initialDistance);
  }

  // Commute projection state (independent of main trip round-trip)
  const [commuteDays, setCommuteDays] = useState<string>("22");
  const [commuteIncludeReturn, setCommuteIncludeReturn] = useState<boolean>(true);

  const pathname = usePathname();
  const hasHydratedUrlRef = useRef(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const radioRefs = useRef<Partial<Record<FuelType, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      const sp = readInitialSearchParams();
      if (sp) {
        const f = pickEnumParam(sp, "f", FUEL_TYPES);
        const eff = pickNumericParam(sp, "eff");
        const p = pickNumericParam(sp, "p");
        const targetFuel: FuelType = f ?? "petrol";

        if (f !== null) {
          setFuelType(f);
        }

        const validEff =
          eff !== null &&
          parseNumericInput(eff, {
            label: "Mileage / Efficiency",
            required: true,
            allowZero: false,
          }).valid
            ? eff
            : null;
        const validPrice =
          p !== null &&
          parseNumericInput(p, {
            label: "Fuel price",
            required: true,
            allowZero: true,
          }).valid
            ? p
            : null;

        if (validEff !== null || validPrice !== null) {
          setFuelInputs((prev) => ({
            ...prev,
            [targetFuel]: {
              efficiency: validEff ?? prev[targetFuel].efficiency,
              price: validPrice ?? prev[targetFuel].price,
            },
          }));
        }

        const d = pickNumericParam(sp, "d");
        if (
          d !== null &&
          parseNumericInput(d, {
            label: "Distance",
            required: true,
            allowZero: true,
          }).valid
        ) {
          setDistance(d);
        }

        const rt = pickBoolParam(sp, "rt");
        if (rt !== null) {
          setIsRoundTrip(rt);
        }

        const pax = pickNumericParam(sp, "pax");
        if (
          pax !== null &&
          parseNumericInput(pax, {
            label: "Passengers",
            required: true,
            integerOnly: true,
            min: 1,
            max: 100,
          }).valid
        ) {
          setPassengers(pax);
        }

        const cd = pickNumericParam(sp, "cd");
        if (
          cd !== null &&
          parseNumericInput(cd, {
            label: "Working days",
            required: true,
            integerOnly: true,
            min: 1,
            max: 31,
          }).valid
        ) {
          setCommuteDays(cd);
        }

        const cr = pickBoolParam(sp, "cr");
        if (cr !== null) {
          setCommuteIncludeReturn(cr);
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

  const activeConfig = FUEL_CONFIGS[fuelType];
  const efficiency = fuelInputs[fuelType].efficiency;
  const price = fuelInputs[fuelType].price;

  const updateCurrentFuelField = (field: "efficiency" | "price", value: string) => {
    setFuelInputs((prev) => ({
      ...prev,
      [fuelType]: {
        ...prev[fuelType],
        [field]: value,
      },
    }));
  };

  const handleFuelTypeChange = (type: FuelType) => {
    setFuelType(type);
  };

  const handleFuelRadioKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % FUEL_TYPES.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + FUEL_TYPES.length) % FUEL_TYPES.length;
    }
    if (nextIndex !== -1) {
      e.preventDefault();
      const nextType = FUEL_TYPES[nextIndex];
      if (nextType) {
        setFuelType(nextType);
        radioRefs.current[nextType]?.focus();
      }
    }
  };

  const handlePresetClick = (preset: {
    label: string;
    fuelType: FuelType;
    efficiency: string;
  }) => {
    setFuelType(preset.fuelType);
    setFuelInputs((prev) => ({
      ...prev,
      [preset.fuelType]: {
        efficiency: preset.efficiency,
        price:
          prev[preset.fuelType].price.trim() === ""
            ? FUEL_CONFIGS[preset.fuelType].defaultPrice
            : prev[preset.fuelType].price,
      },
    }));
    trackToolAction("apply_preset", "fuel-cost-calculator", preset.label);
  };

  const handleReset = () => {
    clearCopyTimer();
    setFuelType("petrol");
    setFuelInputs(createDefaultFuelInputs());
    setDistance(initialDistance);
    setIsRoundTrip(false);
    setPassengers("1");
    setCommuteDays("22");
    setCommuteIncludeReturn(true);
    setCopied(false);
    setCopyError("");
    trackToolAction("tool_reset", "fuel-cost-calculator");
  };

  // Validate inputs using shared validation helpers
  const distCheck = parseNumericInput(distance, {
    label: "Distance",
    required: true,
    allowZero: true,
  });
  const effCheck = parseNumericInput(efficiency, {
    label: "Mileage / Efficiency",
    required: true,
    allowZero: false,
  });
  const priceCheck = parseNumericInput(price, {
    label: "Fuel price",
    required: true,
    allowZero: true,
  });
  const passCheck = parseNumericInput(passengers, {
    label: "Passengers",
    required: true,
    integerOnly: true,
    min: 1,
    max: 100,
  });
  const commuteDaysCheck = parseNumericInput(commuteDays, {
    label: "Working days",
    required: true,
    integerOnly: true,
    min: 1,
    max: 31,
  });

  // Decouple passengers from core trip calculations
  const isCoreValid = distCheck.valid && effCheck.valid && priceCheck.valid;

  const trip = isCoreValid
    ? calculateFuelTrip({
        distance: distCheck.num,
        isRoundTrip,
        efficiency: effCheck.num,
        price: priceCheck.num,
        passengers: passCheck.num,
        passengersValid: passCheck.valid,
        commuteDays: commuteDaysCheck.num,
        commuteDaysValid: commuteDaysCheck.valid,
        commuteIncludeReturn,
      })
    : null;

  const isTripValid = Boolean(trip && trip.valid);
  const isCommuteValid = Boolean(trip && trip.valid && trip.commuteValid);

  const trimmedDistance = distance.trim();
  const trimmedEfficiency = efficiency.trim();
  const trimmedPrice = price.trim();
  const trimmedPassengers = passCheck.valid ? passengers.trim() || "1" : "1";
  const trimmedCommuteDays = commuteDays.trim();
  const hasCustomCommute =
    isCommuteValid &&
    commuteDaysCheck.valid &&
    (trimmedCommuteDays !== "22" || !commuteIncludeReturn);
  const shareCommuteDays = hasCustomCommute ? trimmedCommuteDays : undefined;
  const shareCommuteReturn = hasCustomCommute
    ? commuteIncludeReturn
      ? "1"
      : "0"
    : undefined;

  const shareParams: QueryParamMap = isTripValid
    ? {
        f: fuelType,
        d: trimmedDistance,
        eff: trimmedEfficiency,
        p: trimmedPrice,
        rt: isRoundTrip ? "1" : "0",
        pax: trimmedPassengers,
        cd: shareCommuteDays,
        cr: shareCommuteReturn,
      }
    : {};

  useEffect(() => {
    if (!hasHydratedUrlRef.current || !isTripValid) return;
    syncBrowserQueryParams({
      f: fuelType,
      d: trimmedDistance,
      eff: trimmedEfficiency,
      p: trimmedPrice,
      rt: isRoundTrip ? "1" : "0",
      pax: trimmedPassengers,
      cd: shareCommuteDays,
      cr: shareCommuteReturn,
    });
  }, [
    isTripValid,
    fuelType,
    trimmedDistance,
    trimmedEfficiency,
    trimmedPrice,
    isRoundTrip,
    trimmedPassengers,
    shareCommuteDays,
    shareCommuteReturn,
  ]);

  const shareUrl = buildToolShareUrl(
    pathname || "/tools/fuel-cost-calculator",
    shareParams
  );

  const dailyPreviewDist = distCheck.valid
    ? commuteIncludeReturn
      ? distCheck.num * 2
      : distCheck.num
    : 0;
  const isDailyPreviewSafe = distCheck.valid && isSafeValue(dailyPreviewDist);

  const monthlyCommuteDist =
    isCommuteValid && trip && commuteDaysCheck.valid
      ? trip.dailyCommuteDist * commuteDaysCheck.num
      : 0;
  const yearlyCommuteDist =
    isCommuteValid && trip && commuteDaysCheck.valid
      ? trip.dailyCommuteDist * commuteDaysCheck.num * 12
      : 0;

  const formatFuelQuantity = (val: number): string => {
    const unitLabel = Math.abs(val - 1) < 1e-6 ? activeConfig.unitSingular : activeConfig.unitPlural;
    return `${formatAdaptiveIn(val)} ${unitLabel}`;
  };

  const passengerSuffix = passCheck.valid && passCheck.num === 1 ? "person" : "people";
  const commuteDaysSuffix = commuteDaysCheck.valid && commuteDaysCheck.num === 1 ? "day/month" : "days/month";

  const tripSummaryText = (() => {
    if (!trip || !trip.valid) return "";

    const tripTypeLabel = isRoundTrip ? "Round Trip (2-Way)" : "One-Way Trip";
    const priceFormatted = formatAdaptiveIn(priceCheck.num);
    const effFormatted = formatAdaptiveIn(effCheck.num);
    const distFormatted = formatAdaptiveIn(distCheck.num);

    const lines = [
      `Trip Fuel Summary (${activeConfig.label}):`,
      `• Entered Distance: ${distFormatted} km (${tripTypeLabel})`,
      `• Effective Total Distance: ${formatAdaptiveIn(trip.effectiveDistance)} km`,
      `• Mileage: ${effFormatted} ${activeConfig.efficiencyUnit}`,
      `• Price: ₹${priceFormatted} / ${activeConfig.priceDenominator}`,
      `• Total Fuel: ${formatFuelQuantity(trip.totalFuel)}`,
      `• Total Cost: ₹${formatInr2(trip.totalCost)}`,
      `• Running Cost / km: ₹${formatInr2(trip.costPerKm)} / km`,
    ];

    if (trip.perPersonCost !== null && passCheck.valid && passCheck.num > 1) {
      lines.push(`• Per Person (${passCheck.num} people): ₹${formatInr2(trip.perPersonCost)}`);
    }

    if (trip.commuteValid && commuteDaysCheck.valid) {
      lines.push("");
      lines.push("Commute Expense Projection:");
      lines.push(
        `• Daily Commute (${commuteIncludeReturn ? "Round-Trip 2x" : "One-Way"}): ${formatAdaptiveIn(trip.dailyCommuteDist)} km = ₹${formatInr2(trip.dailyCommuteCost)}`
      );
      lines.push(
        `• Monthly (${commuteDaysCheck.num} ${commuteDaysCheck.num === 1 ? "day" : "days"}): ₹${formatInr2(trip.monthlyCommuteCost)}`
      );
      lines.push(
        `• Yearly (12 months): ₹${formatInr2(trip.yearlyCommuteCost)} (approx. ₹${formatInrRounded(trip.yearlyCommuteCost)})`
      );
    }

    lines.push(`Calculated via ToolHub (${shareUrl})`);
    return lines.join("\n");
  })();

  const handleCopySummary = async () => {
    if (!tripSummaryText) return;

    clearCopyTimer();
    const res = await copyTextSafe(tripSummaryText);
    if (res.ok) {
      setCopied(true);
      setCopyError("");
      trackToolAction("copy_result", "fuel-cost-calculator", fuelType);
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2500);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy summary to clipboard.");
      copyTimerRef.current = setTimeout(() => {
        setCopyError("");
        copyTimerRef.current = null;
      }, 5000);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <RecentToolRecorder slug="fuel-cost-calculator" />
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
          Interactive Fuel &amp; Commute Cost Estimator
        </h2>
        <p className="text-gray-400 text-sm">
          Calculate trip fuel expense, fuel needed, running cost per km, and monthly commute budgets.
        </p>
      </div>

      {/* Fuel Type Selector */}
      <div className="mb-5">
        <span
          id="fuel-type-label"
          className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
        >
          Select Vehicle Fuel / Energy Type
        </span>
        <div
          role="radiogroup"
          aria-labelledby="fuel-type-label"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {FUEL_TYPES.map((type, idx) => {
            const cfg = FUEL_CONFIGS[type];
            const isSelected = fuelType === type;
            return (
              <button
                key={type}
                ref={(el) => {
                  radioRefs.current[type] = el;
                }}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleFuelTypeChange(type)}
                onKeyDown={(e) => handleFuelRadioKeyDown(e, idx)}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 ${
                  isSelected
                    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/30 font-semibold"
                    : "bg-gray-800/80 text-gray-300 hover:bg-gray-700/80 hover:text-white"
                }`}
              >
                <span aria-hidden="true" className="mr-1.5">
                  {cfg.emoji}
                </span>
                {cfg.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Vehicle Scenario Presets */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-xs text-gray-400 font-medium">Vehicle presets:</span>
        {VEHICLE_PRESETS.map((preset) => {
          const isActive =
            fuelType === preset.fuelType && efficiency.trim() === preset.efficiency;
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => handlePresetClick(preset)}
              className={`text-xs px-2.5 py-1 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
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

      {/* Popular Indian Highway Route Presets */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs text-gray-400 font-medium">Popular Indian highway routes:</span>
        {HIGHWAY_ROUTE_PRESETS.map((route) => {
          const isActive = distCheck.valid && distCheck.num === route.numKm;
          return (
            <button
              key={route.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setDistance(route.distance);
                trackToolAction("apply_preset", "fuel-cost-calculator", route.label);
              }}
              className={`text-xs px-2.5 py-1 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                isActive
                  ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white font-semibold"
                  : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {route.label}
            </button>
          );
        })}
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Distance Input & Round Trip Toggle */}
        <div>
          <label htmlFor="fuel-distance" className="block text-sm font-medium text-gray-300 mb-1.5">
            Trip Distance
          </label>
          <div className="relative">
            <input
              id="fuel-distance"
              type="text"
              inputMode="decimal"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              placeholder="e.g. 100"
              aria-invalid={Boolean(distCheck.error)}
              aria-describedby={distCheck.error ? "fuel-distance-error" : undefined}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-16 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                distCheck.error
                  ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                  : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
            >
              km
            </span>
          </div>
          <div className="min-h-[1.25rem] mt-1">
            {distCheck.error && (
              <p id="fuel-distance-error" role="alert" className="text-red-400 text-xs">
                {distCheck.error}
              </p>
            )}
          </div>

          {/* Round-Trip Checkbox */}
          <div className="mt-1.5 flex items-center justify-between flex-wrap gap-2 min-h-[1.5rem]">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-300 hover:text-white select-none">
              <input
                id="fuel-round-trip"
                type="checkbox"
                checked={isRoundTrip}
                onChange={(e) => setIsRoundTrip(e.target.checked)}
                className="w-4 h-4 rounded border-gray-700 bg-gray-950 text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 cursor-pointer"
              />
              <span>Round Trip (Return Journey)</span>
            </label>
            {isTripValid && trip && isRoundTrip && (
              <span className="text-xs font-mono tabular-nums font-medium text-blue-300 bg-blue-950/60 border border-blue-800/50 px-2 py-0.5 rounded">
                Effective: {formatAdaptiveIn(trip.effectiveDistance)} km ({formatAdaptiveIn(distCheck.num)} × 2)
              </span>
            )}
          </div>
        </div>

        {/* Mileage / Efficiency Input */}
        <div>
          <label htmlFor="fuel-efficiency" className="block text-sm font-medium text-gray-300 mb-1.5">
            Vehicle Mileage / Efficiency
          </label>
          <div className="relative">
            <input
              id="fuel-efficiency"
              type="text"
              inputMode="decimal"
              value={efficiency}
              onChange={(e) => updateCurrentFuelField("efficiency", e.target.value)}
              placeholder={`e.g. ${activeConfig.defaultEfficiency}`}
              aria-invalid={Boolean(effCheck.error)}
              aria-describedby={effCheck.error ? "fuel-efficiency-error" : undefined}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-24 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                effCheck.error
                  ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                  : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
            >
              {activeConfig.efficiencyUnit}
            </span>
          </div>
          <div className="min-h-[1.25rem] mt-1">
            {effCheck.error && (
              <p id="fuel-efficiency-error" role="alert" className="text-red-400 text-xs">
                {effCheck.error}
              </p>
            )}
          </div>
        </div>

        {/* Price Input */}
        <div>
          <label htmlFor="fuel-price" className="block text-sm font-medium text-gray-300 mb-1.5">
            Fuel Price
          </label>
          <div className="relative">
            <input
              id="fuel-price"
              type="text"
              inputMode="decimal"
              value={price}
              onChange={(e) => updateCurrentFuelField("price", e.target.value)}
              placeholder={`e.g. ${activeConfig.defaultPrice}`}
              aria-invalid={Boolean(priceCheck.error)}
              aria-describedby={priceCheck.error ? "fuel-price-error" : undefined}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-24 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                priceCheck.error
                  ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                  : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
            >
              {activeConfig.priceUnit}
            </span>
          </div>
          <div className="min-h-[1.25rem] mt-1">
            {priceCheck.error && (
              <p id="fuel-price-error" role="alert" className="text-red-400 text-xs">
                {priceCheck.error}
              </p>
            )}
          </div>
        </div>

        {/* Passengers / Split Cost */}
        <div>
          <label htmlFor="fuel-passengers" className="block text-sm font-medium text-gray-300 mb-1.5">
            Split Between Passengers
          </label>
          <div className="relative">
            <input
              id="fuel-passengers"
              type="text"
              inputMode="numeric"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              placeholder="1"
              aria-invalid={Boolean(passCheck.error)}
              aria-describedby={passCheck.error ? "fuel-passengers-error" : undefined}
              className={`w-full bg-gray-950 border text-white rounded-xl pl-4 pr-24 py-2.5 font-mono tabular-nums focus:outline-none focus-visible:ring-2 transition-colors ${
                passCheck.error
                  ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                  : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
            >
              {passengerSuffix}
            </span>
          </div>
          <div className="min-h-[1.25rem] mt-1">
            {passCheck.error && (
              <p id="fuel-passengers-error" role="alert" className="text-red-400 text-xs">
                {passCheck.error}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Derived Trip Overflow Alert */}
      {trip && !trip.valid && trip.error && (
        <div
          id="fuel-trip-error"
          role="alert"
          className="mb-6 bg-red-950/60 border border-red-800 text-red-300 text-sm px-4 py-3 rounded-xl"
        >
          {trip.error}
        </div>
      )}

      {/* Main Single Trip Result Display Box */}
      <div
        aria-live="polite"
        className="bg-gray-950 border border-gray-800 rounded-xl p-5 mb-6"
      >
        <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
          <span className="text-xs uppercase tracking-wider text-gray-400">
            Estimated Trip Fuel Cost{" "}
            {isRoundTrip && <span className="text-blue-400 font-semibold">(Round Trip)</span>}
          </span>
          {isTripValid && trip && (
            <span className="text-xs text-gray-400 tabular-nums">
              Distance:{" "}
              <strong className="text-gray-200">{formatAdaptiveIn(trip.effectiveDistance)} km</strong>
            </span>
          )}
        </div>
        <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 font-mono tabular-nums mb-4">
          {isTripValid && trip ? `₹${formatInr2(trip.totalCost)}` : "—"}
        </div>

        {/* Trip Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-800/80">
          <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-800">
            <span className="block text-xs text-gray-400">{activeConfig.consumptionLabel}</span>
            <span className="text-base font-semibold text-white font-mono tabular-nums">
              {isTripValid && trip ? formatFuelQuantity(trip.totalFuel) : "—"}
            </span>
          </div>
          <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-800">
            <span className="block text-xs text-gray-400">Running Cost / km</span>
            <span className="text-base font-semibold text-green-400 font-mono tabular-nums">
              {isTripValid && trip ? `₹${formatInr2(trip.costPerKm)} / km` : "—"}
            </span>
          </div>
          <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-800">
            <span className="block text-xs text-gray-400">
              {passCheck.valid && passCheck.num > 1
                ? `Cost per Person (${passCheck.num})`
                : "Cost per Person"}
            </span>
            <span className="text-base font-semibold text-yellow-400 font-mono tabular-nums">
              {isTripValid && trip && trip.perPersonCost !== null
                ? `₹${formatInr2(trip.perPersonCost)}`
                : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Commute Expense Projection Section */}
      <div className="bg-gray-950/70 border border-gray-800 rounded-xl p-5 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span aria-hidden="true">📅</span> Regular Commute Expense Projection
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Estimate recurring fuel expenses based on your daily one-way distance (
              {distCheck.valid ? `${formatAdaptiveIn(distCheck.num)} km` : "entered distance"}).
            </p>
          </div>
        </div>

        {/* Commute Controls & Assumptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 pb-4 border-t border-gray-800/80 text-xs">
          {/* Include Return Journey Toggle */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer text-gray-300 hover:text-white select-none">
              <input
                id="commute-return-journey"
                type="checkbox"
                checked={commuteIncludeReturn}
                onChange={(e) => setCommuteIncludeReturn(e.target.checked)}
                className="w-4 h-4 rounded border-gray-700 bg-gray-950 text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 cursor-pointer"
              />
              <span className="font-medium">Include return journey in daily commute (2-way)</span>
            </label>
            <p className="text-gray-400 mt-1.5 pl-6">
              Daily distance:{" "}
              <strong className="text-gray-200 tabular-nums">
                {isDailyPreviewSafe ? `${formatAdaptiveIn(dailyPreviewDist)} km` : "—"}
              </strong>{" "}
              {distCheck.valid &&
                (commuteIncludeReturn
                  ? `(${formatAdaptiveIn(distCheck.num)} km × 2)`
                  : "(one-way only)")}
            </p>
          </div>

          {/* Commute Days Selector & Presets */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label htmlFor="commute-days" className="font-medium text-gray-300">
                Working Days / Month:
              </label>
              <div className="flex items-center gap-1">
                {["20", "22", "26"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={commuteDays.trim() === preset}
                    onClick={() => {
                      setCommuteDays(preset);
                      trackToolAction(
                        "apply_preset",
                        "fuel-cost-calculator",
                        `${preset}d_commute`
                      );
                    }}
                    className={`px-2 py-0.5 rounded text-xs font-mono tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      commuteDays.trim() === preset
                        ? "bg-blue-600 hover:bg-blue-700 text-white font-bold"
                        : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                    }`}
                  >
                    {preset}d
                  </button>
                ))}
              </div>
            </div>
            <div className="relative">
              <input
                id="commute-days"
                type="text"
                inputMode="numeric"
                value={commuteDays}
                onChange={(e) => setCommuteDays(e.target.value)}
                placeholder="22"
                aria-invalid={Boolean(commuteDaysCheck.error)}
                aria-describedby={commuteDaysCheck.error ? "commute-days-error" : undefined}
                className={`w-full bg-gray-950 border text-white rounded-lg pl-3 pr-24 py-1.5 font-mono tabular-nums text-xs focus:outline-none focus-visible:ring-2 transition-colors ${
                  commuteDaysCheck.error
                    ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                    : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
                }`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400"
              >
                {commuteDaysSuffix}
              </span>
            </div>
            <div className="min-h-[1.25rem] mt-1">
              {commuteDaysCheck.error && (
                <p id="commute-days-error" role="alert" className="text-red-400 text-xs">
                  {commuteDaysCheck.error}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Commute Overflow Error */}
        {trip && trip.valid && trip.commuteError && (
          <div
            id="fuel-commute-error"
            role="alert"
            className="mb-3 bg-red-950/60 border border-red-800 text-red-300 text-xs px-3 py-2 rounded-lg"
          >
            {trip.commuteError}
          </div>
        )}

        {/* Commute Projections Cards */}
        <div aria-live="polite" className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="bg-gray-900/80 p-3 rounded-lg border border-gray-800">
            <span className="block text-xs text-gray-400">Daily Commute</span>
            <span className="text-base font-bold text-white font-mono tabular-nums">
              {isCommuteValid && trip ? `₹${formatInr2(trip.dailyCommuteCost)}` : "—"}
            </span>
            <span className="block text-xs text-gray-400 mt-0.5 tabular-nums">
              {isCommuteValid && trip
                ? `${formatAdaptiveIn(trip.dailyCommuteDist)} km / day`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900/80 p-3 rounded-lg border border-gray-800">
            <span className="block text-xs text-gray-400">
              Monthly Cost (
              {commuteDaysCheck.valid
                ? `${commuteDaysCheck.num} ${commuteDaysCheck.num === 1 ? "day" : "days"}`
                : "—"}
              )
            </span>
            <span className="text-base font-bold text-blue-400 font-mono tabular-nums">
              {isCommuteValid && trip ? `₹${formatInr2(trip.monthlyCommuteCost)}` : "—"}
            </span>
            <span className="block text-xs text-gray-400 mt-0.5 tabular-nums">
              {isCommuteValid && isSafeValue(monthlyCommuteDist)
                ? `${formatAdaptiveIn(monthlyCommuteDist)} km / mo`
                : "—"}
            </span>
          </div>

          <div className="bg-gray-900/80 p-3 rounded-lg border border-gray-800">
            <span className="block text-xs text-gray-400">Yearly Projection (12 mo)</span>
            <span className="text-base font-bold text-green-400 font-mono tabular-nums">
              {isCommuteValid && trip ? `₹${formatInr2(trip.yearlyCommuteCost)}` : "—"}
            </span>
            <span className="block text-xs text-gray-400 mt-0.5 tabular-nums">
              {isCommuteValid && trip && isSafeValue(yearlyCommuteDist)
                ? `${formatAdaptiveIn(yearlyCommuteDist)} km / yr (≈ ₹${formatInrRounded(trip.yearlyCommuteCost)})`
                : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Copy Error Banner */}
      {copyError && (
        <div
          id="fuel-copy-error"
          role="alert"
          className="mb-4 bg-red-950/60 border border-red-800 text-red-300 text-xs px-3 py-2 rounded-lg"
        >
          {copyError}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            disabled={!isTripValid}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isTripValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-800/60 text-gray-400 cursor-not-allowed"
            }`}
          >
            {copied ? (
              <>
                <span aria-hidden="true" className="text-green-300">
                  ✓
                </span>{" "}
                Copied to Clipboard
              </>
            ) : (
              <>
                <span aria-hidden="true">📋</span> Copy Trip Summary
              </>
            )}
          </button>
          {isTripValid && tripSummaryText ? (
            <a
              href={buildWhatsAppShareUrl(tripSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackToolAction("share_whatsapp", "fuel-cost-calculator", fuelType)
              }
              aria-label="Share on WhatsApp — trip fuel summary (opens in new tab)"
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
    </div>
  );
}
