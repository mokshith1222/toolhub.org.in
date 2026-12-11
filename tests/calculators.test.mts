import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import * as nodeModule from "node:module";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

// Node 24 executes .ts natively, but lib/*.ts uses extensionless relative imports
// (e.g. `./validation`) for Next.js/bundler resolution. Register a lightweight
// test-only resolve hook so `node --test tests/calculators.test.ts` resolves `.ts`
// siblings without altering production `lib/*` sources.
interface NodeModuleWithHooks {
  registerHooks?: (hooks: {
    resolve: (
      specifier: string,
      context: { parentURL?: string },
      nextResolve: (specifier: string, context: { parentURL?: string }) => unknown
    ) => unknown;
  }) => void;
}

(nodeModule as unknown as NodeModuleWithHooks).registerHooks?.({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      !/\.[cm]?[jt]sx?$/i.test(specifier) &&
      context.parentURL
    ) {
      const tsCandidate = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(tsCandidate))) {
        return nextResolve(tsCandidate.href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const {
  analyzeText,
  calculateExactAge,
  calculateFuelTrip,
  calculateGst,
  calculateLoanEmi,
  calculateMarksPercentage,
  calculateSip,
  CGPA_SCHEMES,
  checkExamAgeEligibility,
  convertCgpaToPercentage,
  convertLandArea,
  convertPercentageToCgpa,
  convertSpeed,
  formatDurationParts,
  LAND_UNITS,
  speedToKmh,
  toKm,
} = await import("../lib/calculators");

const { STATIC_ROUTES } = await import("../lib/catalog");
const { CGPA_UNIVERSITY_PAGES } = await import("../lib/cgpaPages");
const { FUEL_ROUTE_PAGES } = await import("../lib/fuelRoutes");
const { canonicalUrlForPath } = await import("../lib/metadata");
const { buildWhatsAppShareUrl, formatAdaptiveIn, formatInr2 } = await import("../lib/format");
const { REGIONAL_LAND_PAGES } = await import("../lib/landPairs");
const {
  buildToolShareUrl,
  pickBoolParam,
  pickEnumParam,
  pickIsoDateParam,
  pickNumericParam,
  serializeSearchParams,
} = await import("../lib/urlState");
const { isSafeValue, MAX_SUPPORTED_VALUE, parseNumericInput } = await import("../lib/validation");

function assertApprox(actual: number, expected: number, tolerance = 1e-4, msg?: string) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    msg ?? `Expected ${actual} to be within ${tolerance} of ${expected}`
  );
}

describe("validation helpers: isSafeValue & parseNumericInput", () => {
  it("validates safe value bounds", () => {
    assert.equal(isSafeValue(0), true);
    assert.equal(isSafeValue(1e-8), true);
    assert.equal(isSafeValue(MAX_SUPPORTED_VALUE), true);
    assert.equal(isSafeValue(-0.001), false);
    assert.equal(isSafeValue(MAX_SUPPORTED_VALUE * 1.1), false);
    assert.equal(isSafeValue(Number.POSITIVE_INFINITY), false);
    assert.equal(isSafeValue(Number.NaN), false);
    assert.equal(isSafeValue(1000, 1000), true);
    assert.equal(isSafeValue(1000.01, 1000), false);
  });

  it("parses valid numbers, decimals, scientific notation, and Indian/US commas", () => {
    assert.deepEqual(parseNumericInput("10000", { label: "Amount" }), {
      valid: true,
      empty: false,
      num: 10000,
      error: "",
    });
    assert.equal(parseNumericInput("1,00,000", { label: "Amount" }).num, 100000);
    assert.equal(parseNumericInput("12,345.67", { label: "Amount" }).num, 12345.67);
    assert.equal(parseNumericInput(" .5 ", { label: "Rate" }).num, 0.5);
    assert.equal(parseNumericInput("1e-7", { label: "Rate" }).num, 1e-7);
    assert.equal(parseNumericInput("20", { label: "Tenure", integerOnly: true }).num, 20);
  });

  it("handles zero rules and explicit scientific zero correctly", () => {
    const disallowed = parseNumericInput("0", { label: "Distance", allowZero: false });
    assert.equal(disallowed.valid, false);
    assert.match(disallowed.error, /greater than 0/i);

    const allowed = parseNumericInput("0", { label: "Rate", allowZero: true });
    assert.equal(allowed.valid, true);
    assert.equal(allowed.num, 0);

    const sciZero = parseNumericInput("0.0e-10", { label: "Rate", allowZero: true });
    assert.equal(sciZero.valid, true);
    assert.equal(sciZero.num, 0);
  });

  it("rejects underflowing scientific notation, overflow, commas with junk, and invalid strings", () => {
    const underflow = parseNumericInput("1e-325", { label: "Area", allowZero: true });
    assert.equal(underflow.valid, false);
    assert.match(underflow.error, /too small/i);

    const overflow = parseNumericInput("1e16", { label: "Amount" });
    assert.equal(overflow.valid, false);
    assert.match(overflow.error, /at most/i);

    const customMax = parseNumericInput("1001", { label: "GST Rate", max: 1000 });
    assert.equal(customMax.valid, false);

    const emptyReq = parseNumericInput("   ", { label: "Amount", required: true });
    assert.equal(emptyReq.valid, false);
    assert.equal(emptyReq.empty, true);

    const emptyOpt = parseNumericInput("", { label: "Amount", required: false });
    assert.equal(emptyOpt.valid, false);
    assert.equal(emptyOpt.error, "");

    for (const bad of ["NaN", "Infinity", "-Infinity", "-5", "-1.2e3", "12abc", "1.2.3", "--10", "abc"]) {
      const res = parseNumericInput(bad, { label: "Value" });
      assert.equal(res.valid, false, `Expected '${bad}' to fail validation`);
    }

    const nonInt = parseNumericInput("12.5", { label: "Months", integerOnly: true });
    assert.equal(nonInt.valid, false);
    assert.match(nonInt.error, /whole number/i);

    const belowMin = parseNumericInput("2", { label: "Months", min: 3 });
    assert.equal(belowMin.valid, false);
    assert.match(belowMin.error, /at least 3/i);
  });
});

describe("formatting helpers: formatInr2 & formatAdaptiveIn", () => {
  it("formats Indian currency and handles overflow/non-finite inputs", () => {
    assert.equal(formatInr2(123456.7), "1,23,456.70");
    assert.equal(formatInr2(0), "0.00");
    assert.equal(formatInr2(Number.NaN), "—");
    assert.equal(formatInr2(Number.POSITIVE_INFINITY), "—");
    assert.equal(formatInr2(MAX_SUPPORTED_VALUE * 2), "—");
  });

  it("adapts precision for zero, sub-1e-6, sub-1, mid-range, and large values", () => {
    assert.equal(formatAdaptiveIn(0), "0");
    assert.equal(formatAdaptiveIn(5e-7), "5.0000e-7");
    assert.equal(formatAdaptiveIn(1e-5), "1.0000e-5");
    assert.equal(formatAdaptiveIn(0.0005), "0.0005");
    assert.equal(formatAdaptiveIn(12.34567), "12.3457");
    assert.equal(formatAdaptiveIn(123456.789), "1,23,456.79");
    assert.equal(formatAdaptiveIn(Number.NaN), "—");
    assert.equal(formatAdaptiveIn(MAX_SUPPORTED_VALUE + 1e12), "—");
  });
});

describe("calculateFuelTrip", () => {
  it("calculates one-way, round-trip, passenger split, and commute projections", () => {
    const oneWay = calculateFuelTrip({
      distance: 100,
      isRoundTrip: false,
      efficiency: 20,
      price: 100,
      passengers: 2,
      passengersValid: true,
      commuteDays: 22,
      commuteDaysValid: true,
      commuteIncludeReturn: true,
    });
    assert.equal(oneWay.valid, true);
    assert.equal(oneWay.effectiveDistance, 100);
    assert.equal(oneWay.totalFuel, 5);
    assert.equal(oneWay.totalCost, 500);
    assert.equal(oneWay.costPerKm, 5);
    assert.equal(oneWay.perPersonCost, 250);
    assert.equal(oneWay.commuteValid, true);
    assert.equal(oneWay.dailyCommuteDist, 200);
    assert.equal(oneWay.dailyCommuteCost, 1000);
    assert.equal(oneWay.monthlyCommuteCost, 22000);
    assert.equal(oneWay.yearlyCommuteCost, 264000);

    const roundTrip = calculateFuelTrip({
      distance: 100,
      isRoundTrip: true,
      efficiency: 20,
      price: 100,
      passengers: 1,
      passengersValid: false,
      commuteDays: 20,
      commuteDaysValid: false,
      commuteIncludeReturn: false,
    });
    assert.equal(roundTrip.effectiveDistance, 200);
    assert.equal(roundTrip.totalFuel, 10);
    assert.equal(roundTrip.totalCost, 1000);
    assert.equal(roundTrip.costPerKm, 5);
    assert.equal(roundTrip.perPersonCost, null);
    assert.equal(roundTrip.commuteValid, false);
  });

  it("handles zero distance and overflow edge cases", () => {
    const zeroDist = calculateFuelTrip({
      distance: 0,
      isRoundTrip: false,
      efficiency: 16,
      price: 102,
      passengers: 1,
      passengersValid: true,
      commuteDays: 22,
      commuteDaysValid: true,
      commuteIncludeReturn: true,
    });
    assert.equal(zeroDist.valid, true);
    assert.equal(zeroDist.totalFuel, 0);
    assert.equal(zeroDist.totalCost, 0);
    assert.equal(zeroDist.costPerKm, 102 / 16);

    const distOverflow = calculateFuelTrip({
      distance: 9e14,
      isRoundTrip: true,
      efficiency: 15,
      price: 100,
      passengers: 1,
      passengersValid: true,
      commuteDays: 22,
      commuteDaysValid: false,
      commuteIncludeReturn: false,
    });
    assert.equal(distOverflow.valid, false);

    const commuteOverflow = calculateFuelTrip({
      distance: 1e13,
      isRoundTrip: false,
      efficiency: 1,
      price: 10,
      passengers: 1,
      passengersValid: true,
      commuteDays: 30,
      commuteDaysValid: true,
      commuteIncludeReturn: true,
    });
    assert.equal(commuteOverflow.valid, true);
    assert.equal(commuteOverflow.commuteValid, false);
    assert.match(commuteOverflow.commuteError, /exceeds supported range/i);
  });
});

describe("convertLandArea", () => {
  it("converts standardized Indian land units accurately", () => {
    const acre = convertLandArea(1, "acre");
    assert.equal(acre.valid, true);
    assert.equal(acre.baseSqFt, 43560);
    assertApprox(acre.results.guntha, 40, 1e-9);
    assertApprox(acre.results.cent, 100, 1e-9);
    assertApprox(acre.results.sqyd, 4840, 1e-9);
    assertApprox(acre.results.kanal, 8, 1e-9);
    assertApprox(acre.results.marla, 160, 1e-9);

    const hectare = convertLandArea(1, "hectare");
    assert.equal(hectare.valid, true);
    assertApprox(hectare.results.sqm, 10000, 1e-9);

    const gujaratVigha = convertLandArea(1, "bigha_gj");
    assertApprox(gujaratVigha.results.guntha, 16, 1e-9);

    const wbBigha = convertLandArea(1, "bigha_wb");
    assertApprox(wbBigha.results.katha_wb, 20, 1e-9);
  });

  it("handles zero, sub-1e-6, and overflow values", () => {
    const zero = convertLandArea(0, "guntha");
    assert.equal(zero.valid, true);
    assert.equal(zero.baseSqFt, 0);
    assert.equal(zero.results.sqft, 0);

    const tiny = convertLandArea(1e-8, "sqft");
    assert.equal(tiny.valid, true);
    assert.ok(tiny.results.acre > 0 && tiny.results.acre < 1e-12);

    const overflow = convertLandArea(1e14, "hectare");
    assert.equal(overflow.valid, false);
  });
});

describe("speed converters & kinematics helpers", () => {
  it("converts speed units accurately and catches overflow", () => {
    const kmh100 = convertSpeed(100, "kmh");
    assert.equal(kmh100.valid, true);
    assertApprox(kmh100.results.ms, 27.777778, 1e-5);
    assertApprox(kmh100.results.mph, 62.137119, 1e-5);

    const mach1 = convertSpeed(1, "mach");
    assert.equal(mach1.valid, true);
    assertApprox(mach1.baseKmh, 1234.8, 1e-9);
    assertApprox(mach1.results.ms, 343, 1e-9);

    const zero = convertSpeed(0, "knot");
    assert.equal(zero.valid, true);
    assert.equal(zero.baseKmh, 0);

    const overflow = convertSpeed(1e14, "mach");
    assert.equal(overflow.valid, false);
  });

  it("converts toKm, speedToKmh, and formats sub-second/sub-minute/hour durations", () => {
    assert.equal(toKm(10, "km"), 10);
    assertApprox(toKm(10, "miles"), 16.09344, 1e-9);
    assert.equal(toKm(500, "meters"), 0.5);

    assert.equal(speedToKmh(10, "ms"), 36);
    assertApprox(speedToKmh(10, "knot"), 18.52, 1e-9);
    assertApprox(speedToKmh(60, "mph"), 96.56064, 1e-9);

    const subSec = formatDurationParts(0.456);
    assert.equal(subSec.display, "0.46 sec");

    const subMin = formatDurationParts(45);
    assert.equal(subMin.display, "45 sec");

    const minsSecs = formatDurationParts(95);
    assert.equal(minsSecs.display, "1 min 35 sec");

    const hrMin = formatDurationParts(3660);
    assert.equal(hrMin.display, "1 hr 1 min");

    const zeroDur = formatDurationParts(0);
    assert.equal(zeroDur.display, "0 hr 0 min");
    assert.equal(zeroDur.decimalHours, 0);
  });
});

describe("calculateGst", () => {
  it("computes exclusive GST for intra-state and inter-state supply", () => {
    const intra = calculateGst(10000, 18, "exclusive", "intra");
    assert.equal(intra.valid, true);
    assert.equal(intra.baseAmount, 10000);
    assert.equal(intra.gstAmount, 1800);
    assert.equal(intra.cgstAmount, 900);
    assert.equal(intra.sgstAmount, 900);
    assert.equal(intra.igstAmount, 0);
    assert.equal(intra.totalAmount, 11800);

    const inter = calculateGst(10000, 18, "exclusive", "inter");
    assert.equal(inter.valid, true);
    assert.equal(inter.cgstAmount, 0);
    assert.equal(inter.sgstAmount, 0);
    assert.equal(inter.igstAmount, 1800);
    assert.equal(inter.totalAmount, 11800);
  });

  it("extracts reverse inclusive GST accurately", () => {
    const inclusive = calculateGst(1180, 18, "inclusive", "intra");
    assert.equal(inclusive.valid, true);
    assertApprox(inclusive.baseAmount, 1000, 1e-6);
    assertApprox(inclusive.gstAmount, 180, 1e-6);
    assertApprox(inclusive.cgstAmount, 90, 1e-6);
    assertApprox(inclusive.sgstAmount, 90, 1e-6);
    assert.equal(inclusive.totalAmount, 1180);
  });

  it("handles zero, sub-1e-6, and overflow limits", () => {
    const zeroRate = calculateGst(5000, 0, "exclusive", "intra");
    assert.equal(zeroRate.valid, true);
    assert.equal(zeroRate.gstAmount, 0);
    assert.equal(zeroRate.totalAmount, 5000);

    const zeroAmt = calculateGst(0, 18, "inclusive", "inter");
    assert.equal(zeroAmt.valid, true);
    assert.equal(zeroAmt.baseAmount, 0);
    assert.equal(zeroAmt.gstAmount, 0);

    const tiny = calculateGst(1e-7, 18, "exclusive", "intra");
    assert.equal(tiny.valid, true);
    assertApprox(tiny.gstAmount, 1.8e-8, 1e-12);

    const rateOverflow = calculateGst(1000, 1001, "exclusive", "intra");
    assert.equal(rateOverflow.valid, false);

    const totalOverflow = calculateGst(9e14, 28, "exclusive", "intra");
    assert.equal(totalOverflow.valid, false);
  });
});

describe("calculateLoanEmi", () => {
  it("computes Home and Car loan EMI and full amortization schedule closing at zero", () => {
    const home = calculateLoanEmi(5000000, 8.5, 240);
    assert.equal(home.valid, true);
    assertApprox(home.monthlyEmi, 43391.16, 0.01);
    assertApprox(home.totalPayable, 10413878.8, 0.1);
    assertApprox(home.totalInterest, 5413878.8, 0.1);
    assert.equal(home.schedule.length, 20);
    assert.equal(home.schedule[19]?.closingBalance, 0);

    const car = calculateLoanEmi(1000000, 9, 60);
    assert.equal(car.valid, true);
    assertApprox(car.monthlyEmi, 20758.36, 0.01);
    assert.equal(car.schedule.length, 5);
    const totalPrincipalPaid = car.schedule.reduce((acc, row) => acc + row.principalPaid, 0);
    assertApprox(totalPrincipalPaid, 1000000, 1e-4);
    assert.equal(car.schedule[4]?.closingBalance, 0);
  });

  it("handles partial-year tenure, 0% interest, and invalid bounds", () => {
    const partial = calculateLoanEmi(100000, 10, 18);
    assert.equal(partial.valid, true);
    assert.equal(partial.schedule.length, 2);
    assert.equal(partial.schedule[1]?.closingBalance, 0);

    const zeroRate = calculateLoanEmi(120000, 0, 12);
    assert.equal(zeroRate.valid, true);
    assert.equal(zeroRate.monthlyEmi, 10000);
    assert.equal(zeroRate.totalInterest, 0);
    assert.equal(zeroRate.totalPayable, 120000);
    assert.equal(zeroRate.principalSharePct, 100);
    assert.equal(zeroRate.interestSharePct, 0);

    assert.equal(calculateLoanEmi(0, 8.5, 12).valid, false);
    assert.equal(calculateLoanEmi(-10000, 8.5, 12).valid, false);
    assert.equal(calculateLoanEmi(100000, 201, 12).valid, false);
    assert.equal(calculateLoanEmi(100000, 8.5, 0).valid, false);
    assert.equal(calculateLoanEmi(100000, 8.5, 601).valid, false);
    assert.equal(calculateLoanEmi(100000, 8.5, 12.5).valid, false);
    assert.equal(calculateLoanEmi(1e14, 200, 600).valid, false);
  });
});

describe("analyzeText", () => {
  it("handles empty and whitespace-only strings", () => {
    assert.deepEqual(analyzeText(""), {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingSeconds: 0,
      speakingSeconds: 0,
    });

    assert.deepEqual(analyzeText("   \n  "), {
      words: 0,
      characters: 6,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 2,
      readingSeconds: 0,
      speakingSeconds: 0,
    });
  });

  it("counts words, characters, sentences, paragraphs, lines, and reading/speaking seconds", () => {
    const sample = "Hello India! Welcome to ToolHub.\n\nCalculate GST and EMI easily?";
    const res = analyzeText(sample);
    assert.equal(res.words, 10);
    assert.equal(res.characters, sample.length);
    assert.equal(res.charactersNoSpaces, sample.replace(/\s/g, "").length);
    assert.equal(res.sentences, 3);
    assert.equal(res.paragraphs, 2);
    assert.equal(res.lines, 3);
    assert.equal(res.readingSeconds, 3); // ceil((10/200)*60) = 3
    assert.equal(res.speakingSeconds, 5); // ceil((10/130)*60) = ceil(4.615) = 5
  });
});

describe("convertCgpaToPercentage & calculateMarksPercentage", () => {
  it("converts CGPA accurately across Indian board and university schemes", () => {
    const cbse = convertCgpaToPercentage(9.2, "cbse");
    assert.equal(cbse.valid, true);
    assertApprox(cbse.percentage, 87.4, 1e-6);
    assert.equal(cbse.formulaLabel, "CGPA × 9.5");

    const vtuCbcs = convertCgpaToPercentage(8.0, "vtu_cbcs");
    assert.equal(vtuCbcs.valid, true);
    assertApprox(vtuCbcs.percentage, 72.5, 1e-6);

    const vtu2021 = convertCgpaToPercentage(8.0, "vtu_2021");
    assert.equal(vtu2021.valid, true);
    assertApprox(vtu2021.percentage, 80, 1e-6);

    const jntu = convertCgpaToPercentage(8.0, "jntu");
    assert.equal(jntu.valid, true);
    assertApprox(jntu.percentage, 75, 1e-6);

    const mumbai = convertCgpaToPercentage(8.0, "mumbai_cbcs");
    assert.equal(mumbai.valid, true);
    assertApprox(mumbai.percentage, 67.8, 1e-6);

    const sppu = convertCgpaToPercentage(8.0, "sppu");
    assert.equal(sppu.valid, true);
    assertApprox(sppu.percentage, 70.4, 1e-6);

    const direct10 = convertCgpaToPercentage(8.5, "direct_10");
    assert.equal(direct10.valid, true);
    assertApprox(direct10.percentage, 85, 1e-6);

    assert.equal(convertCgpaToPercentage(10, "direct_10").percentage, 100);
    assert.equal(convertCgpaToPercentage(0, "cbse").percentage, 0);
  });

  it("enforces scheme minimum thresholds and 0–10 CGPA bounds", () => {
    const vtuLow = convertCgpaToPercentage(0.74, "vtu_cbcs");
    assert.equal(vtuLow.valid, false);
    assert.match(vtuLow.error, /at least 0\.75/i);

    const vtuZero = convertCgpaToPercentage(0, "vtu_cbcs");
    assert.equal(vtuZero.valid, false);

    const jntuLow = convertCgpaToPercentage(0.49, "jntu");
    assert.equal(jntuLow.valid, false);
    assert.match(jntuLow.error, /at least 0\.5/i);

    const jntuZero = convertCgpaToPercentage(0, "jntu");
    assert.equal(jntuZero.valid, false);

    assert.equal(convertCgpaToPercentage(10.01, "cbse").valid, false);
    assert.equal(convertCgpaToPercentage(-0.1, "cbse").valid, false);
    assert.equal(convertCgpaToPercentage(Number.NaN, "cbse").valid, false);
    assert.equal(convertCgpaToPercentage(Number.POSITIVE_INFINITY, "sppu").valid, false);
  });

  it("computes marks percentage and validates obtained/total marks bounds", () => {
    const standard = calculateMarksPercentage(438, 500);
    assert.equal(standard.valid, true);
    assertApprox(standard.percentage, 87.6, 1e-6);

    const zeroObtained = calculateMarksPercentage(0, 500);
    assert.equal(zeroObtained.valid, true);
    assert.equal(zeroObtained.percentage, 0);

    assert.equal(calculateMarksPercentage(400, 0).valid, false);
    assert.equal(calculateMarksPercentage(400, -100).valid, false);
    assert.equal(calculateMarksPercentage(-1, 500).valid, false);
    assert.equal(calculateMarksPercentage(1e15, 1).valid, false);
  });
});

describe("calculateExactAge", () => {
  it("computes exact 0y/0m/0d on the same date and standard UPSC/SSC cut-off ages", () => {
    const sameDay = calculateExactAge("2026-08-01", "2026-08-01");
    assert.equal(sameDay.valid, true);
    assert.equal(sameDay.years, 0);
    assert.equal(sameDay.months, 0);
    assert.equal(sameDay.days, 0);
    assert.equal(sameDay.totalDays, 0);
    assert.equal(sameDay.totalWeeks, 0);
    assert.equal(sameDay.remainderWeekDays, 0);
    assert.equal(sameDay.totalHours, 0);
    assert.equal(sameDay.daysUntilNextBirthday, 0);

    const upscCutoff = calculateExactAge("2002-05-15", "2026-08-01");
    assert.equal(upscCutoff.valid, true);
    assert.equal(upscCutoff.years, 24);
    assert.equal(upscCutoff.months, 2);
    assert.equal(upscCutoff.days, 17);
    assert.equal(upscCutoff.totalDays, 8844);
    assert.equal(upscCutoff.totalWeeks, 1263);
    assert.equal(upscCutoff.remainderWeekDays, 3);
    assert.equal(upscCutoff.totalMonthsApprox, 290);
    assert.equal(upscCutoff.totalHours, 212256);
    assert.equal(upscCutoff.daysUntilNextBirthday, 287);
  });

  it("handles month-end borrowing from 2000-01-31 to 2026-03-01 without negative days", () => {
    const monthEndBorrow = calculateExactAge("2000-01-31", "2026-03-01");
    assert.equal(monthEndBorrow.valid, true);
    assert.equal(monthEndBorrow.years, 26);
    assert.equal(monthEndBorrow.totalDays, 9526);
    assert.ok(
      monthEndBorrow.days >= 0,
      `Expected non-negative days for 2000-01-31 -> 2026-03-01, got ${monthEndBorrow.days}`
    );
  });

  it("handles leap year Feb 29 births, non-leap birthday rollovers, and Feb 28 -> Mar 1 spans", () => {
    const leapExact = calculateExactAge("2004-02-29", "2024-02-29");
    assert.equal(leapExact.valid, true);
    assert.equal(leapExact.years, 20);
    assert.equal(leapExact.months, 0);
    assert.equal(leapExact.days, 0);
    assert.equal(leapExact.totalDays, 7305);
    assert.equal(leapExact.daysUntilNextBirthday, 0);

    const nonLeapBefore = calculateExactAge("2004-02-29", "2025-02-28");
    assert.equal(nonLeapBefore.valid, true);
    assert.equal(nonLeapBefore.years, 20);
    assert.equal(nonLeapBefore.months, 11);
    assert.equal(nonLeapBefore.days, 30);
    assert.equal(nonLeapBefore.daysUntilNextBirthday, 1);

    const nonLeapMar1 = calculateExactAge("2004-02-29", "2025-03-01");
    assert.equal(nonLeapMar1.valid, true);
    assert.equal(nonLeapMar1.daysUntilNextBirthday, 0);

    const nonLeapMar2 = calculateExactAge("2004-02-29", "2025-03-02");
    assert.equal(nonLeapMar2.valid, true);
    assert.equal(nonLeapMar2.daysUntilNextBirthday, 364);

    const feb28Leap = calculateExactAge("2004-02-28", "2024-03-01");
    assert.equal(feb28Leap.valid, true);
    assert.equal(feb28Leap.years, 20);
    assert.equal(feb28Leap.months, 0);
    assert.equal(feb28Leap.days, 2);

    const feb28NonLeap = calculateExactAge("2004-02-28", "2025-03-01");
    assert.equal(feb28NonLeap.valid, true);
    assert.equal(feb28NonLeap.years, 21);
    assert.equal(feb28NonLeap.months, 0);
    assert.equal(feb28NonLeap.days, 1);
  });

  it("rejects invalid calendar dates, out-of-range years, and dob > target", () => {
    const invalidLeapDob = calculateExactAge("2025-02-29", "2026-08-01");
    assert.equal(invalidLeapDob.valid, false);

    const invalidLeapTarget = calculateExactAge("2000-05-15", "2025-02-29");
    assert.equal(invalidLeapTarget.valid, false);

    assert.equal(calculateExactAge("2025-04-31", "2026-08-01").valid, false);
    assert.equal(calculateExactAge("1899-12-31", "2026-08-01").valid, false);
    assert.equal(calculateExactAge("2000-01-01", "2101-01-01").valid, false);
    assert.equal(calculateExactAge("2000/01/01", "2026-08-01").valid, false);

    const dobAfterTarget = calculateExactAge("2026-08-02", "2026-08-01");
    assert.equal(dobAfterTarget.valid, false);
    assert.match(dobAfterTarget.error, /on or before/i);
  });
});

describe("buildWhatsAppShareUrl", () => {
  it("encodes WhatsApp share text properly and clamps to 1,500 characters", () => {
    const sample = "  CGPA: 9.2 -> 87.40% & ₹1,000? Check ToolHub!\nLine 2  ";
    const url = buildWhatsAppShareUrl(sample);
    assert.ok(url.startsWith("https://wa.me/?text="));
    const encodedPayload = url.slice("https://wa.me/?text=".length);
    assert.equal(decodeURIComponent(encodedPayload), sample.trim());
    assert.ok(!encodedPayload.includes(" "));
    assert.ok(!encodedPayload.includes("&"));

    const oversized = `  ${"A".repeat(2000)}  `;
    const clampedUrl = buildWhatsAppShareUrl(oversized);
    const decodedClamped = decodeURIComponent(clampedUrl.slice("https://wa.me/?text=".length));
    assert.equal(decodedClamped.length, 1500);
    assert.equal(decodedClamped, "A".repeat(1500));
  });
});

describe("REGIONAL_LAND_PAGES integrity", () => {
  it("contains 12 unique regional pages with valid units, non-empty FAQs, and concise meta titles <= 58 chars", () => {
    assert.equal(REGIONAL_LAND_PAGES.length, 12);

    const slugs = REGIONAL_LAND_PAGES.map((p) => p.slug);
    assert.equal(new Set(slugs).size, 12, "Expected all 12 regional land slugs to be unique");

    const validUnits = new Set(Object.keys(LAND_UNITS));
    for (const page of REGIONAL_LAND_PAGES) {
      assert.ok(validUnits.has(page.fromUnit), `Invalid fromUnit '${page.fromUnit}' on ${page.slug}`);
      assert.ok(validUnits.has(page.toUnit), `Invalid toUnit '${page.toUnit}' on ${page.slug}`);
      assert.ok(page.highlightUnits.length > 0, `Expected non-empty highlightUnits on ${page.slug}`);
      for (const u of page.highlightUnits) {
        assert.ok(validUnits.has(u), `Invalid highlightUnit '${u}' on ${page.slug}`);
      }
      assert.ok(page.faqs.length > 0, `Expected non-empty FAQs on ${page.slug}`);
      for (const faq of page.faqs) {
        assert.ok(faq.question.trim().length > 0, `Empty FAQ question on ${page.slug}`);
        assert.ok(faq.answerText.trim().length > 0, `Empty FAQ answer on ${page.slug}`);
      }
      assert.ok(
        page.metaTitle.length <= 58,
        `metaTitle too long (${page.metaTitle.length} > 58) on ${page.slug}: "${page.metaTitle}"`
      );
      assert.ok(
        page.metaDescription.trim().length > 0 && page.metaDescription.length <= 155,
        `metaDescription length invalid (${page.metaDescription.length}) on ${page.slug}`
      );
    }
  });
});

describe("convertPercentageToCgpa", () => {
  it("reverses percentage accurately across university schemes and enforces scheme windows", () => {
    const cbse = convertPercentageToCgpa(87.4, "cbse");
    assert.equal(cbse.valid, true);
    assertApprox(cbse.cgpa, 9.2, 1e-6);

    const jntu = convertPercentageToCgpa(70, "jntu");
    assert.equal(jntu.valid, true);
    assertApprox(jntu.cgpa, 7.5, 1e-6);

    const vtu = convertPercentageToCgpa(70, "vtu_cbcs");
    assert.equal(vtu.valid, true);
    assertApprox(vtu.cgpa, 7.75, 1e-6);

    const mumbai = convertPercentageToCgpa(71.35, "mumbai_cbcs");
    assert.equal(mumbai.valid, true);
    assertApprox(mumbai.cgpa, 8.5, 1e-6);

    const sppu = convertPercentageToCgpa(70.4, "sppu");
    assert.equal(sppu.valid, true);
    assertApprox(sppu.cgpa, 8.0, 1e-6);

    // Out-of-window bounds
    assert.equal(convertPercentageToCgpa(96, "cbse").valid, false);
    assert.equal(convertPercentageToCgpa(10, "mumbai_cbcs").valid, false);
    assert.equal(convertPercentageToCgpa(83, "mumbai_cbcs").valid, false);
    assert.equal(convertPercentageToCgpa(-1, "direct_10").valid, false);
    assert.equal(convertPercentageToCgpa(101, "direct_10").valid, false);
  });
});

describe("checkExamAgeEligibility", () => {
  it("validates UPSC/SSC category relaxation, cut-off boundaries, and min/max failures", () => {
    // 1992-05-15 on 2026-08-01 => 34y 2m 17d: fail Gen (32), pass OBC (35)
    const genFail = checkExamAgeEligibility({
      dobIso: "1992-05-15",
      targetIso: "2026-08-01",
      minAgeYears: 21,
      baseMaxAgeYears: 32,
      relaxationYears: 0,
    });
    assert.equal(genFail.valid, true);
    assert.equal(genFail.eligible, false);
    assert.equal(genFail.statusLabel, "Exceeds Maximum Age Limit");

    const obcPass = checkExamAgeEligibility({
      dobIso: "1992-05-15",
      targetIso: "2026-08-01",
      minAgeYears: 21,
      baseMaxAgeYears: 32,
      relaxationYears: 3,
    });
    assert.equal(obcPass.valid, true);
    assert.equal(obcPass.eligible, true);
    assert.equal(obcPass.effectiveMaxAgeYears, 35);

    // Exact 32y 0m 0d upper-boundary warning
    const boundary = checkExamAgeEligibility({
      dobIso: "1994-08-01",
      targetIso: "2026-08-01",
      minAgeYears: 21,
      baseMaxAgeYears: 32,
      relaxationYears: 0,
    });
    assert.equal(boundary.valid, true);
    assert.equal(boundary.isExactUpperBoundary, true);

    // Under minimum age (20y 11m 29d < 21)
    const underMin = checkExamAgeEligibility({
      dobIso: "2005-08-02",
      targetIso: "2026-08-01",
      minAgeYears: 21,
      baseMaxAgeYears: 32,
      relaxationYears: 0,
    });
    assert.equal(underMin.valid, true);
    assert.equal(underMin.eligible, false);
    assert.equal(underMin.statusLabel, "Under Minimum Age Limit");
  });
});

describe("calculateSip", () => {
  it("computes regular monthly SIP against closed-form annuity-due formula and annual step-up SIP", () => {
    // 10,000/month for 10y at 12% p.a. (i = 0.01, n = 120)
    const regular = calculateSip(10_000, 12, 10, 0);
    assert.equal(regular.valid, true);
    assert.equal(regular.totalInvested, 1_200_000);
    const closedForm = 10_000 * (((Math.pow(1.01, 120) - 1) / 0.01) * 1.01);
    assertApprox(regular.totalValue, closedForm, 1e-2);
    assert.equal(regular.extraStepUpGain, 0);
    assert.equal(regular.schedule.length, 10);

    // 10% Annual Step-Up increases final wealth substantially
    const stepUp = calculateSip(10_000, 12, 10, 10);
    assert.equal(stepUp.valid, true);
    assert.ok(stepUp.totalInvested > regular.totalInvested);
    assert.ok(stepUp.totalValue > regular.totalValue);
    assertApprox(stepUp.regularSipValue, regular.totalValue, 1e-2);
    assertApprox(stepUp.extraStepUpGain, stepUp.totalValue - stepUp.regularSipValue, 1e-2);

    // 0% return simply sums contributions
    const zeroRate = calculateSip(5_000, 0, 5, 0);
    assert.equal(zeroRate.valid, true);
    assert.equal(zeroRate.totalInvested, 300_000);
    assertApprox(zeroRate.totalValue, 300_000, 1e-6);
    assertApprox(zeroRate.estimatedReturns, 0, 1e-6);

    // Invalid bounds
    assert.equal(calculateSip(0, 12, 10, 0).valid, false);
    assert.equal(calculateSip(10_000, 12, 5.5, 0).valid, false);
    assert.equal(calculateSip(10_000, 12, 51, 0).valid, false);
  });
});

describe("CGPA_UNIVERSITY_PAGES & FUEL_ROUTE_PAGES integrity", () => {
  it("validates 6 unique CGPA university pages and 6 unique highway fuel routes with clean SERP limits", () => {
    assert.equal(CGPA_UNIVERSITY_PAGES.length, 6);
    assert.equal(new Set(CGPA_UNIVERSITY_PAGES.map((p) => p.slug)).size, 6);

    for (const uni of CGPA_UNIVERSITY_PAGES) {
      assert.ok(uni.schemeId in CGPA_SCHEMES, `Invalid schemeId on ${uni.slug}`);
      assert.ok(uni.metaTitle.length <= 48, `CGPA metaTitle > 48c (${uni.metaTitle.length}): ${uni.slug}`);
      assert.ok(
        uni.metaDescription.length >= 110 && uni.metaDescription.length <= 155,
        `CGPA metaDescription invalid (${uni.metaDescription.length}): ${uni.slug}`
      );
      assert.ok(uni.faqs.length >= 4, `Expected >=4 FAQs on ${uni.slug}`);
    }

    assert.equal(FUEL_ROUTE_PAGES.length, 6);
    assert.equal(new Set(FUEL_ROUTE_PAGES.map((r) => r.slug)).size, 6);

    for (const route of FUEL_ROUTE_PAGES) {
      assert.ok(route.distanceKm > 0, `Positive distance required on ${route.slug}`);
      assert.ok(route.metaTitle.length <= 48, `Route metaTitle > 48c (${route.metaTitle.length}): ${route.slug}`);
      assert.ok(
        route.metaDescription.length >= 110 && route.metaDescription.length <= 155,
        `Route metaDescription invalid (${route.metaDescription.length}): ${route.slug}`
      );
      assert.ok(route.faqs.length >= 4, `Expected >=4 FAQs on ${route.slug}`);
      assert.ok(route.workedTripTitle.trim().length > 0 && route.workedTripBody.trim().length > 0);
    }
    for (const land of REGIONAL_LAND_PAGES) {
      assert.ok(land.workedExampleTitle.trim().length > 0 && land.workedExampleBody.trim().length > 0);
    }
  });
});

describe("urlState & canonical root consistency", () => {
  it("serializes safe params cleanly, aligns root trailing slash, and excludes legal boilerplate from sitemap", () => {
    assert.equal(canonicalUrlForPath("/"), "https://toolhub.org.in");
    assert.equal(canonicalUrlForPath("/tools/land-area-converter"), "https://toolhub.org.in/tools/land-area-converter");
    assert.equal(buildToolShareUrl("/"), "https://toolhub.org.in");

    const sitemapStaticPaths = STATIC_ROUTES.filter((r) => r.sitemapInclude).map((r) => r.path);
    assert.deepEqual(sitemapStaticPaths, ["/", "/tools", "/guides", "/about"]);

    const shareUrl = buildToolShareUrl("/tools/fuel-cost-calculator", {
      fuel: "petrol",
      d: "250",
      pax: "4",
      empty: "",
      omit: undefined,
    });
    assert.equal(shareUrl, "https://toolhub.org.in/tools/fuel-cost-calculator?fuel=petrol&d=250&pax=4");

    assert.equal(buildToolShareUrl("/tools/land-area-converter"), "https://toolhub.org.in/tools/land-area-converter");
    assert.equal(serializeSearchParams({ a: "1\n2", b: null }), "a=12");

    const parsed = new URLSearchParams("v=100.5&u=cent&bad=<script>&rt=1&as=2026-08-01&badDate=2025-02-29");
    assert.equal(pickNumericParam(parsed, "v"), "100.5");
    assert.equal(pickNumericParam(parsed, "bad"), null);
    assert.equal(pickEnumParam(parsed, "u", ["acre", "cent", "sqft"] as const), "cent");
    assert.equal(pickEnumParam(parsed, "u", ["acre", "sqft"] as const), null);
    assert.equal(pickBoolParam(parsed, "rt"), true);
    assert.equal(pickIsoDateParam(parsed, "as"), "2026-08-01");
    assert.equal(pickIsoDateParam(parsed, "badDate"), null);
  });
});
