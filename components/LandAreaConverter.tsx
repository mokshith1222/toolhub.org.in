"use client";

import { useState } from "react";

type LandUnit =
  | "sqft"
  | "sqm"
  | "sqyd"
  | "acre"
  | "hectare"
  | "guntha"
  | "cent"
  | "ground"
  | "ankanam"
  | "bigha_pucca"
  | "bigha_wb";

interface UnitDef {
  id: LandUnit;
  name: string;
  shortLabel: string;
  regionNote: string;
  sqftPerUnit: number;
}

const SQM_TO_SQFT = 1 / 0.09290304;
const MAX_SUPPORTED_VALUE = 1e12;

const UNITS: Record<LandUnit, UnitDef> = {
  sqft: {
    id: "sqft",
    name: "Square Feet",
    shortLabel: "sq ft",
    regionNote: "Pan-India urban real estate",
    sqftPerUnit: 1,
  },
  sqm: {
    id: "sqm",
    name: "Square Meters",
    shortLabel: "sq m",
    regionNote: "Official SI metric & RERA",
    sqftPerUnit: SQM_TO_SQFT,
  },
  sqyd: {
    id: "sqyd",
    name: "Square Yards / Gaj",
    shortLabel: "sq yd / Gaj",
    regionNote: "North India residential plots",
    sqftPerUnit: 9,
  },
  acre: {
    id: "acre",
    name: "Acre",
    shortLabel: "Acre",
    regionNote: "Pan-India agricultural & large plots",
    sqftPerUnit: 43560,
  },
  hectare: {
    id: "hectare",
    name: "Hectare",
    shortLabel: "ha",
    regionNote: "Government land & revenue records",
    sqftPerUnit: 10000 * SQM_TO_SQFT,
  },
  guntha: {
    id: "guntha",
    name: "Guntha / Gunta",
    shortLabel: "Guntha",
    regionNote: "Maharashtra, Karnataka, Gujarat, Telangana",
    sqftPerUnit: 1089,
  },
  cent: {
    id: "cent",
    name: "Cent",
    shortLabel: "Cent",
    regionNote: "Kerala, Tamil Nadu, Andhra Pradesh, Karnataka",
    sqftPerUnit: 435.6,
  },
  ground: {
    id: "ground",
    name: "Ground",
    shortLabel: "Ground",
    regionNote: "Tamil Nadu (Chennai)",
    sqftPerUnit: 2400,
  },
  ankanam: {
    id: "ankanam",
    name: "Ankanam",
    shortLabel: "Ankanam",
    regionNote: "Andhra Pradesh & Telangana regions",
    sqftPerUnit: 72,
  },
  bigha_pucca: {
    id: "bigha_pucca",
    name: "Bigha (Pucca / UP-Raj)",
    shortLabel: "Bigha (Pucca)",
    regionNote: "UP, Rajasthan, Bihar standard (3,025 sq yd)",
    sqftPerUnit: 27225,
  },
  bigha_wb: {
    id: "bigha_wb",
    name: "Bigha (WB / Assam)",
    shortLabel: "Bigha (WB)",
    regionNote: "West Bengal, Assam, Tripura standard (20 Katha)",
    sqftPerUnit: 14400,
  },
};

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
  "bigha_pucca",
  "bigha_wb",
];

const QUICK_PRESETS: { label: string; value: string; unit: LandUnit }[] = [
  { label: "1 Acre", value: "1", unit: "acre" },
  { label: "1 Guntha", value: "1", unit: "guntha" },
  { label: "10 Cent", value: "10", unit: "cent" },
  { label: "1,000 sq ft", value: "1000", unit: "sqft" },
  { label: "1 Bigha (Pucca)", value: "1", unit: "bigha_pucca" },
];

export default function LandAreaConverter() {
  const [inputValue, setInputValue] = useState<string>("1");
  const [sourceUnit, setSourceUnit] = useState<LandUnit>("acre");

  const trimmed = inputValue.trim();
  let validationError = "";
  let numVal = NaN;
  let isValidInput = false;

  if (trimmed !== "") {
    const isValidFormat = /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(trimmed);
    if (!isValidFormat) {
      validationError = "Please enter a valid non-negative numeric value.";
    } else {
      const parsed = Number(trimmed);
      if (!Number.isFinite(parsed) || parsed > MAX_SUPPORTED_VALUE) {
        validationError = "Value exceeds supported calculation range.";
      } else {
        numVal = parsed;
        isValidInput = true;
      }
    }
  }

  const baseSqFt = isValidInput ? numVal * UNITS[sourceUnit].sqftPerUnit : 0;

  const formatResult = (val: number): string => {
    if (!Number.isFinite(val)) return "—";
    if (val === 0) return "0";
    if (Math.abs(val) >= 1000) {
      return val.toLocaleString("en-IN", { maximumFractionDigits: 2 });
    }
    if (Math.abs(val) >= 1) {
      return Number(val.toFixed(4)).toLocaleString("en-IN", { maximumFractionDigits: 4 });
    }
    return Number(val.toFixed(6)).toString();
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs text-gray-400 mr-1">Quick Examples:</span>
        {QUICK_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setInputValue(preset.value);
              setSourceUnit(preset.unit);
            }}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
              inputValue === preset.value && sourceUnit === preset.unit
                ? "bg-blue-600 border-blue-500 text-white"
                : "bg-gray-950 border-gray-800 text-gray-300 hover:border-blue-500/50 hover:text-white"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Input Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="land-area-value" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Enter Area Value
          </label>
          <input
            id="land-area-value"
            type="text"
            inputMode="decimal"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g. 1"
            className="w-full bg-gray-950 border border-gray-700 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-white font-mono text-lg"
          />
        </div>

        <div>
          <label htmlFor="land-area-unit" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Select Unit
          </label>
          <select
            id="land-area-unit"
            value={sourceUnit}
            onChange={(e) => setSourceUnit(e.target.value as LandUnit)}
            className="w-full bg-gray-950 border border-gray-700 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-white text-base"
          >
            {UNIT_ORDER.map((key) => (
              <option key={key} value={key}>
                {UNITS[key].name} ({UNITS[key].shortLabel})
              </option>
            ))}
          </select>
        </div>
      </div>

      {validationError && (
        <div className="mb-6 bg-red-950/50 border border-red-800 text-red-300 text-sm px-4 py-3 rounded-xl">
          {validationError}
        </div>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {UNIT_ORDER.map((key) => {
          const def = UNITS[key];
          const converted = isValidInput ? baseSqFt / def.sqftPerUnit : 0;
          const isSource = key === sourceUnit;
          return (
            <div
              key={key}
              className={`rounded-xl p-4 border transition-colors ${
                isSource
                  ? "bg-blue-950/40 border-blue-600/60"
                  : "bg-gray-950 border-gray-800"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold text-gray-300">{def.name}</span>
                <span className="text-[11px] font-mono text-gray-500">{def.shortLabel}</span>
              </div>
              <div className="text-xl font-bold font-mono text-white">
                {isValidInput ? formatResult(converted) : "—"}
              </div>
              <div className="text-[11px] text-gray-500 mt-1">{def.regionNote}</div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-gray-400 mt-5 leading-relaxed">
        <strong>Regional Note:</strong> Standard units like Acre (43,560 sq ft), Guntha (1,089 sq ft), and Cent
        (435.6 sq ft) are fixed fractions across India, whereas <strong>Bigha</strong> varies by state and
        district. Check your local state revenue department notification for official deed registrations.
      </p>
    </div>
  );
}
