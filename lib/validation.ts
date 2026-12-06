export const MAX_SUPPORTED_VALUE = 1e15;

export function isSafeValue(v: number, max = MAX_SUPPORTED_VALUE): boolean {
  return typeof v === "number" && Number.isFinite(v) && !Number.isNaN(v) && v >= 0 && v <= max;
}

export interface ParsedNumberResult {
  valid: boolean;
  empty: boolean;
  num: number;
  error: string;
}

export interface ParseNumberOptions {
  label: string;
  required?: boolean;
  allowZero?: boolean;
  integerOnly?: boolean;
  min?: number;
  max?: number;
}

export function parseNumericInput(raw: string, opts: ParseNumberOptions): ParsedNumberResult {
  const {
    label,
    required = true,
    allowZero = false,
    integerOnly = false,
    min = 0,
    max = MAX_SUPPORTED_VALUE,
  } = opts;

  const trimmed = raw.trim();
  if (trimmed === "") {
    return {
      valid: false,
      empty: true,
      num: 0,
      error: required ? `${label} is required.` : "",
    };
  }

  // Strip comma grouping separators (e.g., "1,000" or "1,00,000")
  const normalized = trimmed.replace(/,/g, "");

  if (/^[+-]?infinity$/i.test(normalized) || /^nan$/i.test(normalized)) {
    return { valid: false, empty: false, num: 0, error: `Enter a valid number for ${label}.` };
  }

  if (normalized.startsWith("-")) {
    const isNegNum = /^-(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(normalized);
    return {
      valid: false,
      empty: false,
      num: 0,
      error: isNegNum ? `${label} cannot be negative.` : `Enter a valid number for ${label}.`,
    };
  }

  const pattern = integerOnly
    ? /^\d+$/
    : /^(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/;

  if (!pattern.test(normalized)) {
    return {
      valid: false,
      empty: false,
      num: 0,
      error: integerOnly
        ? `${label} must be a whole number.`
        : `Enter a valid number for ${label}.`,
    };
  }

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed > max) {
    return {
      valid: false,
      empty: false,
      num: 0,
      error: `${label} must be at most ${max.toLocaleString("en-IN")}.`,
    };
  }

  // Detect scientific notation underflowing to 0 (e.g., "1e-325")
  const isExplicitZero = /^(?:0+(?:\.0+)?|\.0+)(?:[eE][+-]?\d+)?$/i.test(normalized);
  if (parsed === 0 && !isExplicitZero) {
    return {
      valid: false,
      empty: false,
      num: 0,
      error: `${label} is too small to represent accurately.`,
    };
  }

  if (!allowZero && parsed === 0) {
    return {
      valid: false,
      empty: false,
      num: 0,
      error: `${label} must be greater than 0.`,
    };
  }

  if (parsed < min) {
    return {
      valid: false,
      empty: false,
      num: 0,
      error: `${label} must be at least ${min}.`,
    };
  }

  return { valid: true, empty: false, num: parsed, error: "" };
}
