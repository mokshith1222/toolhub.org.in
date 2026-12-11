import { SITE_URL } from "./catalog";

export type QueryParamMap = Record<string, string | undefined | null>;

const MAX_PARAM_VALUE_LENGTH = 48;

export function serializeSearchParams(params: QueryParamMap): string {
  const sp = new URLSearchParams();
  for (const [key, raw] of Object.entries(params)) {
    if (typeof raw !== "string") continue;
    const cleaned = raw.trim().replace(/[\u0000-\u001F\u007F]/g, "").slice(0, MAX_PARAM_VALUE_LENGTH);
    if (cleaned.length > 0) {
      sp.set(key, cleaned);
    }
  }
  return sp.toString();
}

export function buildToolShareUrl(pathname: string, params?: QueryParamMap): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const isRoot = normalizedPath === "/";
  const baseUrl = isRoot ? SITE_URL : `${SITE_URL}${normalizedPath.replace(/\/+$/, "")}`;
  const query = params ? serializeSearchParams(params) : "";
  return query ? `${baseUrl}?${query}` : baseUrl;
}

export function syncBrowserQueryParams(params: QueryParamMap): void {
  if (typeof window === "undefined") return;
  try {
    const query = serializeSearchParams(params);
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
  } catch {
    // Ignore history API restrictions in embedded frames
  }
}

export function readInitialSearchParams(): URLSearchParams | null {
  if (typeof window === "undefined") return null;
  try {
    return new URLSearchParams(window.location.search);
  } catch {
    return null;
  }
}

export function pickNumericParam(
  params: URLSearchParams,
  key: string,
  maxLen = 24
): string | null {
  const raw = params.get(key)?.trim();
  if (!raw || raw.length > maxLen) return null;
  return /^[0-9.,]+$/.test(raw) ? raw : null;
}

export function pickEnumParam<T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[]
): T | null {
  const raw = params.get(key)?.trim();
  if (!raw) return null;
  return (allowed as readonly string[]).includes(raw) ? (raw as T) : null;
}

export function pickBoolParam(params: URLSearchParams, key: string): boolean | null {
  const raw = params.get(key)?.trim().toLowerCase();
  if (raw === "1" || raw === "true") return true;
  if (raw === "0" || raw === "false") return false;
  return null;
}

export function pickIsoDateParam(params: URLSearchParams, key: string): string | null {
  const raw = params.get(key)?.trim();
  if (!raw) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!match) return null;
  const y = Number(match[1]);
  const mo = Number(match[2]);
  const d = Number(match[3]);
  if (y < 1900 || y > 2100 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d
    ? raw
    : null;
}
