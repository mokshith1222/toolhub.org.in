/**
 * Lightweight, cookie-free analytics dispatch helper.
 * Safely forwards tool interaction telemetry if GA4 `gtag` is configured on window,
 * without adding third-party network scripts or affecting runtime performance.
 */
export type ToolAnalyticsEvent =
  | "copy_result"
  | "share_whatsapp"
  | "apply_preset"
  | "tool_reset";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

export function trackToolAction(
  action: ToolAnalyticsEvent,
  toolSlug: string,
  detail?: string
): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", action, {
        tool_slug: toolSlug,
        page_path: window.location.pathname,
        ...(detail ? { event_label: detail } : {}),
      });
    }
  } catch {
    // Ignore third-party blocker or telemetry exceptions cleanly
  }
}
