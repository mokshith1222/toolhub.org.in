import { isSafeValue } from "./validation";

/* -------------------- 1. FUEL COST CALCULATOR -------------------- */

export type FuelType = "petrol" | "diesel" | "cng" | "ev";

export interface FuelTripInput {
  distance: number;
  isRoundTrip: boolean;
  efficiency: number;
  price: number;
  passengers: number;
  passengersValid: boolean;
  commuteDays: number;
  commuteDaysValid: boolean;
  commuteIncludeReturn: boolean;
}

export interface FuelTripResult {
  valid: boolean;
  error: string;
  effectiveDistance: number;
  totalFuel: number;
  totalCost: number;
  costPerKm: number;
  perPersonCost: number | null;
  commuteValid: boolean;
  commuteError: string;
  dailyCommuteDist: number;
  dailyCommuteCost: number;
  monthlyCommuteCost: number;
  yearlyCommuteCost: number;
}

export function calculateFuelTrip(input: FuelTripInput): FuelTripResult {
  const effectiveDistance = input.isRoundTrip ? input.distance * 2 : input.distance;
  if (!isSafeValue(effectiveDistance)) {
    return {
      valid: false,
      error: "Effective trip distance exceeds supported calculation range.",
      effectiveDistance: 0,
      totalFuel: 0,
      totalCost: 0,
      costPerKm: 0,
      perPersonCost: null,
      commuteValid: false,
      commuteError: "",
      dailyCommuteDist: 0,
      dailyCommuteCost: 0,
      monthlyCommuteCost: 0,
      yearlyCommuteCost: 0,
    };
  }

  const totalFuel = effectiveDistance / input.efficiency;
  const totalCost = totalFuel * input.price;
  const costPerKm = input.price / input.efficiency;

  if (!isSafeValue(totalFuel) || !isSafeValue(totalCost) || !isSafeValue(costPerKm)) {
    return {
      valid: false,
      error: "Calculated fuel or cost exceeds supported range. Check your inputs.",
      effectiveDistance,
      totalFuel: 0,
      totalCost: 0,
      costPerKm: 0,
      perPersonCost: null,
      commuteValid: false,
      commuteError: "",
      dailyCommuteDist: 0,
      dailyCommuteCost: 0,
      monthlyCommuteCost: 0,
      yearlyCommuteCost: 0,
    };
  }

  const perPersonCost =
    input.passengersValid && input.passengers > 0 ? totalCost / input.passengers : null;

  let commuteValid = false;
  let commuteError = "";
  let dailyCommuteDist = 0;
  let dailyCommuteCost = 0;
  let monthlyCommuteCost = 0;
  let yearlyCommuteCost = 0;

  if (input.commuteDaysValid) {
    dailyCommuteDist = input.commuteIncludeReturn ? input.distance * 2 : input.distance;
    const dailyFuel = dailyCommuteDist / input.efficiency;
    dailyCommuteCost = dailyFuel * input.price;
    monthlyCommuteCost = dailyCommuteCost * input.commuteDays;
    yearlyCommuteCost = monthlyCommuteCost * 12;

    if (
      isSafeValue(dailyCommuteDist) &&
      isSafeValue(dailyCommuteCost) &&
      isSafeValue(monthlyCommuteCost) &&
      isSafeValue(yearlyCommuteCost)
    ) {
      commuteValid = true;
    } else {
      commuteError = "Projected annual commute expense exceeds supported range.";
    }
  }

  return {
    valid: true,
    error: "",
    effectiveDistance,
    totalFuel,
    totalCost,
    costPerKm,
    perPersonCost,
    commuteValid,
    commuteError,
    dailyCommuteDist,
    dailyCommuteCost,
    monthlyCommuteCost,
    yearlyCommuteCost,
  };
}

/* -------------------- 2. INDIAN LAND AREA CONVERTER -------------------- */

export type LandUnit =
  | "sqft"
  | "sqm"
  | "sqyd"
  | "acre"
  | "hectare"
  | "guntha"
  | "cent"
  | "ground"
  | "ankanam"
  | "kanal"
  | "marla"
  | "bigha_pucca"
  | "bigha_wb"
  | "bigha_gj"
  | "katha_wb";

export interface LandUnitDef {
  id: LandUnit;
  name: string;
  shortLabel: string;
  regionNote: string;
  sqftPerUnit: number;
}

export const SQM_TO_SQFT = 1 / 0.09290304;

export const LAND_UNITS: Record<LandUnit, LandUnitDef> = {
  sqft: { id: "sqft", name: "Square Feet", shortLabel: "sq ft", regionNote: "Pan-India urban real estate", sqftPerUnit: 1 },
  sqm: { id: "sqm", name: "Square Meters", shortLabel: "sq m", regionNote: "Official SI metric & RERA", sqftPerUnit: SQM_TO_SQFT },
  sqyd: { id: "sqyd", name: "Square Yards / Gaj", shortLabel: "sq yd / Gaj", regionNote: "Delhi NCR, Punjab, Haryana, UP", sqftPerUnit: 9 },
  acre: { id: "acre", name: "Acre", shortLabel: "Acre", regionNote: "Pan-India agricultural & plots", sqftPerUnit: 43560 },
  hectare: { id: "hectare", name: "Hectare", shortLabel: "ha", regionNote: "Revenue records / 7-12 extracts", sqftPerUnit: 10000 * SQM_TO_SQFT },
  guntha: { id: "guntha", name: "Guntha / Gunta", shortLabel: "Guntha", regionNote: "Maharashtra, Karnataka, Gujarat, TS", sqftPerUnit: 1089 },
  cent: { id: "cent", name: "Cent / Dismil", shortLabel: "Cent", regionNote: "Kerala, TN, AP, KA (1/100 Acre)", sqftPerUnit: 435.6 },
  ground: { id: "ground", name: "Ground", shortLabel: "Ground", regionNote: "Tamil Nadu (Chennai standard)", sqftPerUnit: 2400 },
  ankanam: { id: "ankanam", name: "Ankanam", shortLabel: "Ankanam", regionNote: "AP & Telangana regions (standard 72)", sqftPerUnit: 72 },
  kanal: { id: "kanal", name: "Kanal", shortLabel: "Kanal", regionNote: "Punjab, Haryana, Himachal, J&K", sqftPerUnit: 5445 },
  marla: { id: "marla", name: "Marla", shortLabel: "Marla", regionNote: "Punjab, Haryana, Himachal, J&K", sqftPerUnit: 272.25 },
  bigha_pucca: { id: "bigha_pucca", name: "Bigha (Pucca / UP-Raj)", shortLabel: "Bigha (Pucca)", regionNote: "UP, Rajasthan, Bihar std (3,025 sq yd)", sqftPerUnit: 27225 },
  bigha_wb: { id: "bigha_wb", name: "Bigha (WB / Assam)", shortLabel: "Bigha (WB)", regionNote: "West Bengal, Assam, Tripura (20 Katha)", sqftPerUnit: 14400 },
  bigha_gj: { id: "bigha_gj", name: "Vigha / Bigha (Gujarat)", shortLabel: "Vigha (GJ)", regionNote: "Gujarat standard (16 Guntha)", sqftPerUnit: 17424 },
  katha_wb: { id: "katha_wb", name: "Katha (Bengal / Assam)", shortLabel: "Katha (WB)", regionNote: "West Bengal, Assam (1/20 Bigha)", sqftPerUnit: 720 },
};

export function convertLandArea(value: number, fromUnit: LandUnit): {
  valid: boolean;
  error: string;
  baseSqFt: number;
  results: Record<LandUnit, number>;
} {
  const baseSqFt = value * LAND_UNITS[fromUnit].sqftPerUnit;
  if (!isSafeValue(baseSqFt)) {
    return {
      valid: false,
      error: "Converted area exceeds supported calculation range.",
      baseSqFt: 0,
      results: {} as Record<LandUnit, number>,
    };
  }

  const results = {} as Record<LandUnit, number>;
  (Object.keys(LAND_UNITS) as LandUnit[]).forEach((k) => {
    const v = baseSqFt / LAND_UNITS[k].sqftPerUnit;
    results[k] = v;
  });

  return { valid: true, error: "", baseSqFt, results };
}

/* -------------------- 3. SPEED CONVERTER -------------------- */

export type SpeedUnit = "kmh" | "mph" | "ms" | "knot" | "fts" | "mach";

export interface SpeedUnitDef {
  id: SpeedUnit;
  name: string;
  symbol: string;
  kmhPerUnit: number;
}

export const SPEED_UNITS: Record<SpeedUnit, SpeedUnitDef> = {
  kmh: { id: "kmh", name: "Kilometers per hour", symbol: "km/h", kmhPerUnit: 1 },
  mph: { id: "mph", name: "Miles per hour", symbol: "mph", kmhPerUnit: 1.609344 },
  ms: { id: "ms", name: "Meters per second", symbol: "m/s", kmhPerUnit: 3.6 },
  knot: { id: "knot", name: "Knots (Nautical miles/h)", symbol: "kn", kmhPerUnit: 1.852 },
  fts: { id: "fts", name: "Feet per second", symbol: "ft/s", kmhPerUnit: 1.09728 },
  mach: { id: "mach", name: "Mach (Speed of sound at 20°C)", symbol: "Ma", kmhPerUnit: 1234.8 },
};

export function convertSpeed(value: number, fromUnit: SpeedUnit): {
  valid: boolean;
  error: string;
  baseKmh: number;
  results: Record<SpeedUnit, number>;
} {
  const baseKmh = value * SPEED_UNITS[fromUnit].kmhPerUnit;
  if (!isSafeValue(baseKmh)) {
    return {
      valid: false,
      error: "Calculated value exceeds supported calculation range.",
      baseKmh: 0,
      results: {} as Record<SpeedUnit, number>,
    };
  }
  const results = {} as Record<SpeedUnit, number>;
  (Object.keys(SPEED_UNITS) as SpeedUnit[]).forEach((u) => {
    results[u] = baseKmh / SPEED_UNITS[u].kmhPerUnit;
  });
  return { valid: true, error: "", baseKmh, results };
}

/* -------------------- 4. SPEED DISTANCE TIME CALCULATOR -------------------- */

export type SdtMode = "speed" | "distance" | "time";
export type SdtDistanceUnit = "km" | "miles" | "meters";
export type SdtSpeedUnit = "kmh" | "mph" | "ms" | "knot";

export function toKm(val: number, unit: SdtDistanceUnit): number {
  if (unit === "miles") return val * 1.609344;
  if (unit === "meters") return val / 1000;
  return val;
}

export function speedToKmh(val: number, unit: SdtSpeedUnit): number {
  return val * SPEED_UNITS[unit].kmhPerUnit;
}

export function formatDurationParts(totalSeconds: number): {
  display: string;
  decimalHours: number;
  roundedSeconds: number;
} {
  const decimalHours = totalSeconds / 3600;
  const roundedSeconds = Math.round(totalSeconds);
  if (totalSeconds > 0 && totalSeconds < 60) {
    const secLabel = totalSeconds < 1 ? totalSeconds.toFixed(2) : roundedSeconds.toString();
    return {
      display: `${secLabel} sec`,
      decimalHours,
      roundedSeconds,
    };
  }
  const hrs = Math.floor(roundedSeconds / 3600);
  const mins = Math.floor((roundedSeconds % 3600) / 60);
  const secs = roundedSeconds % 60;
  if (hrs === 0 && secs > 0) {
    return { display: `${mins} min ${secs} sec`, decimalHours, roundedSeconds };
  }
  return { display: `${hrs} hr ${mins} min`, decimalHours, roundedSeconds };
}

/* -------------------- 5. INDIAN GST CALCULATOR -------------------- */

export type GstMode = "exclusive" | "inclusive";
export type GstSupplyType = "intra" | "inter";

export interface GstResult {
  valid: boolean;
  error: string;
  baseAmount: number;
  gstAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalAmount: number;
}

export function calculateGst(
  amount: number,
  ratePercent: number,
  mode: GstMode,
  supplyType: GstSupplyType
): GstResult {
  if (!isSafeValue(amount) || !isSafeValue(ratePercent, 1000)) {
    return {
      valid: false,
      error: "Input exceeds supported calculation range.",
      baseAmount: 0,
      gstAmount: 0,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      totalAmount: 0,
    };
  }

  let baseAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (mode === "exclusive") {
    baseAmount = amount;
    gstAmount = (amount * ratePercent) / 100;
    totalAmount = baseAmount + gstAmount;
  } else {
    totalAmount = amount;
    baseAmount = amount / (1 + ratePercent / 100);
    gstAmount = totalAmount - baseAmount;
  }

  if (!isSafeValue(totalAmount) || !isSafeValue(gstAmount) || !isSafeValue(baseAmount)) {
    return {
      valid: false,
      error: "Calculated GST total exceeds supported calculation range.",
      baseAmount: 0,
      gstAmount: 0,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      totalAmount: 0,
    };
  }

  const cgstAmount = supplyType === "intra" ? gstAmount / 2 : 0;
  const sgstAmount = supplyType === "intra" ? gstAmount / 2 : 0;
  const igstAmount = supplyType === "inter" ? gstAmount : 0;

  return {
    valid: true,
    error: "",
    baseAmount,
    gstAmount,
    cgstAmount,
    sgstAmount,
    igstAmount,
    totalAmount,
  };
}

/* -------------------- 6. INDIAN LOAN EMI CALCULATOR -------------------- */

export interface AmortizationYearRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  closingBalance: number;
}

export interface LoanEmiResult {
  valid: boolean;
  error: string;
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
  principalSharePct: number;
  interestSharePct: number;
  schedule: AmortizationYearRow[];
}

export function calculateLoanEmi(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number
): LoanEmiResult {
  if (
    !isSafeValue(principal) ||
    principal <= 0 ||
    !isSafeValue(annualRatePercent, 200) ||
    !Number.isInteger(tenureMonths) ||
    tenureMonths < 1 ||
    tenureMonths > 600
  ) {
    return {
      valid: false,
      error: "Please enter valid loan amount, interest rate (0–200%), and tenure (1–600 months).",
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayable: 0,
      principalSharePct: 100,
      interestSharePct: 0,
      schedule: [],
    };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  let monthlyEmi = 0;

  if (monthlyRate === 0) {
    monthlyEmi = principal / tenureMonths;
  } else {
    const pow = Math.pow(1 + monthlyRate, tenureMonths);
    if (!Number.isFinite(pow)) {
      return {
        valid: false,
        error: "Interest rate and tenure combination exceeds supported precision.",
        monthlyEmi: 0,
        totalInterest: 0,
        totalPayable: 0,
        principalSharePct: 100,
        interestSharePct: 0,
        schedule: [],
      };
    }
    monthlyEmi = (principal * monthlyRate * pow) / (pow - 1);
  }

  const totalPayable = monthlyEmi * tenureMonths;
  const totalInterest = Math.max(0, totalPayable - principal);

  if (!isSafeValue(monthlyEmi) || !isSafeValue(totalPayable) || !isSafeValue(totalInterest)) {
    return {
      valid: false,
      error: "Calculated EMI or total payable exceeds supported range.",
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayable: 0,
      principalSharePct: 100,
      interestSharePct: 0,
      schedule: [],
    };
  }

  const principalSharePct = totalPayable > 0 ? (principal / totalPayable) * 100 : 100;
  const interestSharePct = 100 - principalSharePct;

  const schedule: AmortizationYearRow[] = [];
  let balance = principal;
  let yrPrincipal = 0;
  let yrInterest = 0;

  for (let m = 1; m <= tenureMonths; m++) {
    const interestForMonth = balance * monthlyRate;
    let principalForMonth = monthlyEmi - interestForMonth;
    if (m === tenureMonths || principalForMonth > balance) {
      principalForMonth = balance;
    }
    balance = Math.max(0, balance - principalForMonth);
    yrPrincipal += principalForMonth;
    yrInterest += interestForMonth;

    if (m % 12 === 0 || m === tenureMonths) {
      schedule.push({
        year: Math.ceil(m / 12),
        principalPaid: yrPrincipal,
        interestPaid: yrInterest,
        totalPaid: yrPrincipal + yrInterest,
        closingBalance: balance,
      });
      yrPrincipal = 0;
      yrInterest = 0;
    }
  }

  return {
    valid: true,
    error: "",
    monthlyEmi,
    totalInterest,
    totalPayable,
    principalSharePct,
    interestSharePct,
    schedule,
  };
}

/* -------------------- 7. WORD & CHARACTER COUNTER -------------------- */

export interface TextAnalysis {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingSeconds: number;
  speakingSeconds: number;
}

export function analyzeText(text: string): TextAnalysis {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const trimmed = text.trim();
  const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  const sentences =
    trimmed === ""
      ? 0
      : trimmed
          .split(/[.!?]+/)
          .map((s) => s.trim())
          .filter(Boolean).length;
  const paragraphs =
    trimmed === ""
      ? 0
      : trimmed
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean).length;
  const lines = text === "" ? 0 : text.split(/\r\n|\r|\n/).length;

  const readingSeconds = Math.ceil((words / 200) * 60);
  const speakingSeconds = Math.ceil((words / 130) * 60);

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    lines,
    readingSeconds,
    speakingSeconds,
  };
}

/* -------------------- 8. CGPA TO PERCENTAGE CONVERTER -------------------- */

export type CgpaSchemeId =
  | "cbse"
  | "vtu_cbcs"
  | "vtu_2021"
  | "jntu"
  | "mumbai_cbcs"
  | "sppu"
  | "direct_10";

export interface CgpaSchemeDef {
  id: CgpaSchemeId;
  name: string;
  formulaLabel: string;
  inverseFormulaLabel: string;
  minCgpa: number;
  maxCgpa: number;
  minPct: number;
  maxPct: number;
  note: string;
  compute: (cgpa: number) => number;
  inverseCompute: (percentage: number) => number;
}

export const CGPA_SCHEMES: Record<CgpaSchemeId, CgpaSchemeDef> = {
  cbse: {
    id: "cbse",
    name: "CBSE (10-Point Scale)",
    formulaLabel: "CGPA × 9.5",
    inverseFormulaLabel: "Percentage ÷ 9.5",
    minCgpa: 0,
    maxCgpa: 10,
    minPct: 0,
    maxPct: 95,
    note: "Standard CBSE Class X indicative equivalence factor (9.5).",
    compute: (c) => c * 9.5,
    inverseCompute: (p) => p / 9.5,
  },
  vtu_cbcs: {
    id: "vtu_cbcs",
    name: "VTU (2015 / 2018 CBCS Scheme)",
    formulaLabel: "(CGPA − 0.75) × 10",
    inverseFormulaLabel: "(Percentage ÷ 10) + 0.75",
    minCgpa: 0.75,
    maxCgpa: 10,
    minPct: 0,
    maxPct: 92.5,
    note: "VTU CBCS conversion formula; verify scheme year on official VTU circular.",
    compute: (c) => (c - 0.75) * 10,
    inverseCompute: (p) => p / 10 + 0.75,
  },
  vtu_2021: {
    id: "vtu_2021",
    name: "VTU (2021 / Direct × 10 Scheme)",
    formulaLabel: "CGPA × 10",
    inverseFormulaLabel: "Percentage ÷ 10",
    minCgpa: 0,
    maxCgpa: 10,
    minPct: 0,
    maxPct: 100,
    note: "Direct 10× multiplier used under revised VTU 2021 regulations.",
    compute: (c) => c * 10,
    inverseCompute: (p) => p / 10,
  },
  jntu: {
    id: "jntu",
    name: "JNTU (Hyd / Kakinada / Anantapur R16+)",
    formulaLabel: "(CGPA − 0.5) × 10",
    inverseFormulaLabel: "(Percentage ÷ 10) + 0.5",
    minCgpa: 0.5,
    maxCgpa: 10,
    minPct: 0,
    maxPct: 95,
    note: "Common JNTU 10-point CGPA-to-percentage formula; check transcript back-side.",
    compute: (c) => (c - 0.5) * 10,
    inverseCompute: (p) => p / 10 + 0.5,
  },
  mumbai_cbcs: {
    id: "mumbai_cbcs",
    name: "Mumbai University (10-Pt CBCS)",
    formulaLabel: "7.1 × CGPA + 11",
    inverseFormulaLabel: "(Percentage − 11) ÷ 7.1",
    minCgpa: 0,
    maxCgpa: 10,
    minPct: 11,
    maxPct: 82,
    note: "Mumbai University 10-point Choice Based Credit System formula.",
    compute: (c) => 7.1 * c + 11,
    inverseCompute: (p) => (p - 11) / 7.1,
  },
  sppu: {
    id: "sppu",
    name: "SPPU Pune (General × 8.8 Multiplier)",
    formulaLabel: "CGPA × 8.8",
    inverseFormulaLabel: "Percentage ÷ 8.8",
    minCgpa: 0,
    maxCgpa: 10,
    minPct: 0,
    maxPct: 88,
    note: "Illustrative 8.8 multiplier; SPPU official certificates may apply grade-band equations.",
    compute: (c) => c * 8.8,
    inverseCompute: (p) => p / 8.8,
  },
  direct_10: {
    id: "direct_10",
    name: "Anna University / General 10-Pt Scale",
    formulaLabel: "CGPA × 10",
    inverseFormulaLabel: "Percentage ÷ 10",
    minCgpa: 0,
    maxCgpa: 10,
    minPct: 0,
    maxPct: 100,
    note: "Used by Anna University, BITS, NITs, and standard 10-point systems.",
    compute: (c) => c * 10,
    inverseCompute: (p) => p / 10,
  },
};

export interface ReverseCgpaResult {
  valid: boolean;
  error: string;
  cgpa: number;
  formulaLabel: string;
}

export function convertPercentageToCgpa(
  percentage: number,
  schemeId: CgpaSchemeId
): ReverseCgpaResult {
  const scheme = CGPA_SCHEMES[schemeId];
  if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
    return {
      valid: false,
      error: "Percentage must be between 0% and 100%.",
      cgpa: 0,
      formulaLabel: scheme.inverseFormulaLabel,
    };
  }
  if (percentage < scheme.minPct || percentage > scheme.maxPct) {
    return {
      valid: false,
      error: `For ${scheme.name} (${scheme.formulaLabel}), valid percentages on a 0–${scheme.maxCgpa} CGPA scale lie between ${scheme.minPct}% and ${scheme.maxPct}%.`,
      cgpa: 0,
      formulaLabel: scheme.inverseFormulaLabel,
    };
  }

  const rawCgpa = scheme.inverseCompute(percentage);
  const cgpa = Math.min(scheme.maxCgpa, Math.max(scheme.minCgpa, rawCgpa));
  return {
    valid: true,
    error: "",
    cgpa,
    formulaLabel: scheme.inverseFormulaLabel,
  };
}

export interface CgpaResult {
  valid: boolean;
  error: string;
  percentage: number;
  formulaLabel: string;
}

export function convertCgpaToPercentage(cgpa: number, schemeId: CgpaSchemeId): CgpaResult {
  const scheme = CGPA_SCHEMES[schemeId];
  if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > scheme.maxCgpa) {
    return {
      valid: false,
      error: `CGPA must be between 0 and ${scheme.maxCgpa} for ${scheme.name}.`,
      percentage: 0,
      formulaLabel: scheme.formulaLabel,
    };
  }
  if (cgpa < scheme.minCgpa) {
    return {
      valid: false,
      error: `For ${scheme.name} (${scheme.formulaLabel}), CGPA must be at least ${scheme.minCgpa}.`,
      percentage: 0,
      formulaLabel: scheme.formulaLabel,
    };
  }

  const rawPct = scheme.compute(cgpa);
  const percentage = Math.min(100, Math.max(0, rawPct));
  return {
    valid: true,
    error: "",
    percentage,
    formulaLabel: scheme.formulaLabel,
  };
}

export function calculateMarksPercentage(
  obtained: number,
  total: number
): { valid: boolean; error: string; percentage: number } {
  if (!isSafeValue(total) || total <= 0) {
    return { valid: false, error: "Maximum total marks must be greater than 0.", percentage: 0 };
  }
  if (!isSafeValue(obtained) || obtained < 0) {
    return { valid: false, error: "Obtained marks cannot be negative.", percentage: 0 };
  }
  const percentage = (obtained / total) * 100;
  if (!isSafeValue(percentage, 1000)) {
    return { valid: false, error: "Calculated percentage exceeds supported range.", percentage: 0 };
  }
  return { valid: true, error: "", percentage };
}

/* -------------------- 9. EXACT CHRONOLOGICAL AGE CALCULATOR -------------------- */

export interface AgeResult {
  valid: boolean;
  error: string;
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  remainderWeekDays: number;
  totalMonthsApprox: number;
  totalHours: number;
  daysUntilNextBirthday: number;
}

function parseStrictIsoDateUtc(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 1900 || y > 2100 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function nextBirthdayUtc(dob: Date, fromYear: number): Date {
  const m = dob.getUTCMonth();
  const d = dob.getUTCDate();
  const candidate = new Date(Date.UTC(fromYear, m, d));
  // If Feb 29 in non-leap year, JS overflows to Mar 1
  if (m === 1 && d === 29 && candidate.getUTCMonth() !== 1) {
    return new Date(Date.UTC(fromYear, 2, 1));
  }
  return candidate;
}

export function calculateExactAge(dobIso: string, targetIso: string): AgeResult {
  const empty: AgeResult = {
    valid: false,
    error: "",
    years: 0,
    months: 0,
    days: 0,
    totalDays: 0,
    totalWeeks: 0,
    remainderWeekDays: 0,
    totalMonthsApprox: 0,
    totalHours: 0,
    daysUntilNextBirthday: 0,
  };

  const dob = parseStrictIsoDateUtc(dobIso);
  if (!dob) {
    return { ...empty, error: "Enter a valid Date of Birth (year between 1900 and 2100)." };
  }
  const target = parseStrictIsoDateUtc(targetIso);
  if (!target) {
    return { ...empty, error: "Enter a valid target or exam cut-off date (year between 1900 and 2100)." };
  }
  if (dob.getTime() > target.getTime()) {
    return { ...empty, error: "Date of birth must be on or before the target / cut-off date." };
  }

  let years = target.getUTCFullYear() - dob.getUTCFullYear();
  let months = target.getUTCMonth() - dob.getUTCMonth();
  let days = target.getUTCDate() - dob.getUTCDate();

  let cursorY = target.getUTCFullYear();
  let cursorM = target.getUTCMonth();

  while (days < 0) {
    const daysInPrevMonth = new Date(Date.UTC(cursorY, cursorM, 0)).getUTCDate();
    days += daysInPrevMonth;
    months -= 1;
    cursorM -= 1;
    if (cursorM < 0) {
      cursorM = 11;
      cursorY -= 1;
    }
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.round((target.getTime() - dob.getTime()) / 86_400_000);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainderWeekDays = totalDays % 7;
  const totalMonthsApprox = years * 12 + months;
  const totalHours = totalDays * 24;

  let nextBday = nextBirthdayUtc(dob, target.getUTCFullYear());
  if (nextBday.getTime() < target.getTime()) {
    nextBday = nextBirthdayUtc(dob, target.getUTCFullYear() + 1);
  }
  const daysUntilNextBirthday = Math.round(
    (nextBday.getTime() - target.getTime()) / 86_400_000
  );

  return {
    valid: true,
    error: "",
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    remainderWeekDays,
    totalMonthsApprox,
    totalHours,
    daysUntilNextBirthday,
  };
}

/* -------------------- 10. GOVT EXAM AGE ELIGIBILITY CHECKER -------------------- */

export interface ExamAgeEligibilityInput {
  dobIso: string;
  targetIso: string;
  minAgeYears: number;
  baseMaxAgeYears: number;
  relaxationYears: number;
}

export interface ExamAgeEligibilityResult {
  valid: boolean;
  error: string;
  eligible: boolean;
  isExactUpperBoundary: boolean;
  effectiveMaxAgeYears: number;
  age: AgeResult | null;
  statusLabel: string;
  reason: string;
}

export function checkExamAgeEligibility(
  input: ExamAgeEligibilityInput
): ExamAgeEligibilityResult {
  const { dobIso, targetIso, minAgeYears, baseMaxAgeYears, relaxationYears } = input;
  const effectiveMaxAgeYears = baseMaxAgeYears + relaxationYears;

  const empty: ExamAgeEligibilityResult = {
    valid: false,
    error: "",
    eligible: false,
    isExactUpperBoundary: false,
    effectiveMaxAgeYears,
    age: null,
    statusLabel: "",
    reason: "",
  };

  if (!Number.isInteger(minAgeYears) || minAgeYears < 10 || minAgeYears > 65) {
    return { ...empty, error: "Minimum age limit must be a whole number between 10 and 65." };
  }
  if (!Number.isInteger(baseMaxAgeYears) || baseMaxAgeYears < minAgeYears || baseMaxAgeYears > 80) {
    return {
      ...empty,
      error: "General upper age limit must be a whole number greater than or equal to minimum age (up to 80).",
    };
  }
  if (!Number.isInteger(relaxationYears) || relaxationYears < 0 || relaxationYears > 25) {
    return { ...empty, error: "Category relaxation must be between 0 and 25 years." };
  }

  const age = calculateExactAge(dobIso, targetIso);
  if (!age.valid) {
    return { ...empty, error: age.error };
  }

  if (age.years < minAgeYears) {
    return {
      valid: true,
      error: "",
      eligible: false,
      isExactUpperBoundary: false,
      effectiveMaxAgeYears,
      age,
      statusLabel: "Under Minimum Age Limit",
      reason: `Candidate age (${age.years}y ${age.months}m ${age.days}d) is below the minimum requirement of ${minAgeYears} years as of the cut-off date.`,
    };
  }

  if (age.years > effectiveMaxAgeYears || (age.years === effectiveMaxAgeYears && (age.months > 0 || age.days > 0))) {
    return {
      valid: true,
      error: "",
      eligible: false,
      isExactUpperBoundary: false,
      effectiveMaxAgeYears,
      age,
      statusLabel: "Exceeds Maximum Age Limit",
      reason: `Candidate age (${age.years}y ${age.months}m ${age.days}d) exceeds the ${effectiveMaxAgeYears}-year upper limit (${baseMaxAgeYears} + ${relaxationYears}y relaxation).`,
    };
  }

  if (age.years === effectiveMaxAgeYears && age.months === 0 && age.days === 0) {
    return {
      valid: true,
      error: "",
      eligible: true,
      isExactUpperBoundary: true,
      effectiveMaxAgeYears,
      age,
      statusLabel: "Upper-Limit Cut-Off Boundary",
      reason: `Candidate is exactly ${effectiveMaxAgeYears} years, 0 months, 0 days old on the cut-off date. Verify whether the notification reads 'up to ${effectiveMaxAgeYears} years' vs 'must not have attained ${effectiveMaxAgeYears} years'.`,
    };
  }

  return {
    valid: true,
    error: "",
    eligible: true,
    isExactUpperBoundary: false,
    effectiveMaxAgeYears,
    age,
    statusLabel: "Eligible by Age Limit",
    reason: `Candidate age (${age.years}y ${age.months}m ${age.days}d) falls within the allowed ${minAgeYears}–${effectiveMaxAgeYears} years window (${baseMaxAgeYears} base + ${relaxationYears}y relaxation).`,
  };
}

/* -------------------- 11. SIP & STEP-UP SIP CALCULATOR -------------------- */

export interface SipYearRow {
  year: number;
  monthlySip: number;
  investedToDate: number;
  gainsToDate: number;
  closingValue: number;
}

export interface SipResult {
  valid: boolean;
  error: string;
  totalInvested: number;
  estimatedReturns: number;
  totalValue: number;
  regularSipValue: number;
  extraStepUpGain: number;
  returnMultiple: number;
  schedule: SipYearRow[];
}

export function calculateSip(
  monthlyInvestment: number,
  annualReturnRate: number,
  years: number,
  stepUpPercent = 0
): SipResult {
  const empty: SipResult = {
    valid: false,
    error: "",
    totalInvested: 0,
    estimatedReturns: 0,
    totalValue: 0,
    regularSipValue: 0,
    extraStepUpGain: 0,
    returnMultiple: 0,
    schedule: [],
  };

  if (!isSafeValue(monthlyInvestment) || monthlyInvestment <= 0) {
    return { ...empty, error: "Monthly SIP investment must be greater than ₹0." };
  }
  if (!isSafeValue(annualReturnRate, 100) || annualReturnRate < 0 || annualReturnRate > 100) {
    return { ...empty, error: "Expected annual return rate must be between 0% and 100%." };
  }
  if (!Number.isInteger(years) || years < 1 || years > 50) {
    return { ...empty, error: "Investment tenure must be a whole number of years between 1 and 50." };
  }
  if (!isSafeValue(stepUpPercent, 100) || stepUpPercent < 0 || stepUpPercent > 100) {
    return { ...empty, error: "Annual Step-Up rate must be between 0% and 100%." };
  }

  const monthlyRate = annualReturnRate / 12 / 100;
  let totalValue = 0;
  let totalInvested = 0;
  let regularBalance = 0;
  const schedule: SipYearRow[] = [];

  for (let y = 1; y <= years; y += 1) {
    const currentSip =
      stepUpPercent === 0
        ? monthlyInvestment
        : monthlyInvestment * Math.pow(1 + stepUpPercent / 100, y - 1);

    for (let m = 0; m < 12; m += 1) {
      totalInvested += currentSip;
      totalValue = (totalValue + currentSip) * (1 + monthlyRate);
      regularBalance = (regularBalance + monthlyInvestment) * (1 + monthlyRate);
    }

    if (!isSafeValue(totalValue) || !isSafeValue(totalInvested)) {
      return { ...empty, error: "Projected SIP wealth exceeds supported calculation precision limits." };
    }

    schedule.push({
      year: y,
      monthlySip: currentSip,
      investedToDate: totalInvested,
      gainsToDate: Math.max(0, totalValue - totalInvested),
      closingValue: totalValue,
    });
  }

  const estimatedReturns = Math.max(0, totalValue - totalInvested);
  const extraStepUpGain = stepUpPercent > 0 ? Math.max(0, totalValue - regularBalance) : 0;
  const returnMultiple = totalInvested > 0 ? totalValue / totalInvested : 0;

  return {
    valid: true,
    error: "",
    totalInvested,
    estimatedReturns,
    totalValue,
    regularSipValue: regularBalance,
    extraStepUpGain,
    returnMultiple,
    schedule,
  };
}
