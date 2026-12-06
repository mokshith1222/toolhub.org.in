import { MAX_SUPPORTED_VALUE } from "./validation";

const IN_2DP = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const IN_UP_TO_2DP = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const IN_UP_TO_4DP = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 4,
});

const IN_INT = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

export function formatInr2(val: number): string {
  if (!Number.isFinite(val) || val > MAX_SUPPORTED_VALUE) return "—";
  return IN_2DP.format(val);
}

export function formatInrRounded(val: number): string {
  if (!Number.isFinite(val) || val > MAX_SUPPORTED_VALUE) return "—";
  return IN_INT.format(Math.round(val));
}

export function formatAdaptiveIn(val: number): string {
  if (!Number.isFinite(val) || Math.abs(val) > MAX_SUPPORTED_VALUE) return "—";
  if (val === 0) return "0";
  const abs = Math.abs(val);
  if (abs < 1e-4) {
    return val.toExponential(4);
  }
  if (abs < 1) {
    return IN_UP_TO_4DP.format(Number(val.toFixed(6)));
  }
  if (abs >= 1000) {
    return IN_UP_TO_2DP.format(val);
  }
  return IN_UP_TO_4DP.format(val);
}

export function buildWhatsAppShareUrl(text: string): string {
  const safe = text.trim().slice(0, 1500);
  return `https://wa.me/?text=${encodeURIComponent(safe)}`;
}

export async function copyTextSafe(text: string): Promise<{ ok: boolean; error?: string }> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return { ok: true };
    }
  } catch {
    // Fall through to legacy execCommand fallback
  }

  try {
    if (typeof document !== "undefined") {
      const el = document.createElement("textarea");
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(el);
      if (copied) return { ok: true };
    }
  } catch {
    // Fall through to error message
  }

  return {
    ok: false,
    error: "Clipboard access was blocked by your browser. Please select and copy manually.",
  };
}
