export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "form_start"
  | "generate_lead"
  | "contact_form_error"
  | "portfolio_click"
  | "service_enquiry"
  | "consultation_click"
  | "blog_cta_click"
  | "external_project_click"
  | "inquiry_handoff_prepared";

export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

const GA_ID_PATTERN = /^G-[A-Z0-9]{4,}$/i;
const FORBIDDEN_PII_KEYS = new Set([
  "name",
  "full_name",
  "email",
  "phone",
  "telephone",
  "message",
  "address",
  "user_message",
]);

export const CONSENT_STORAGE_KEY = "shafi_analytics_consent";
export const CONSENT_OPEN_EVENT = "shafi:open-analytics-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getValidatedGaMeasurementId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!raw || !GA_ID_PATTERN.test(raw)) return null;
  return raw;
}

export function isLocalOrDevHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local")
  );
}

export function isAnalyticsEnabledForEnvironment(): boolean {
  if (typeof window === "undefined") return false;
  if (!getValidatedGaMeasurementId()) return false;

  const allowDev = process.env.NEXT_PUBLIC_ENABLE_DEV_ANALYTICS === "true";
  if (!allowDev && isLocalOrDevHostname(window.location.hostname)) {
    return false;
  }

  return true;
}

/**
 * Strips any accidental PII keys or email-like strings before sending analytics.
 */
function sanitizeParams(
  params?: AnalyticsEventParams
): Record<string, string | number | boolean> {
  if (!params) return {};
  const clean: Record<string, string | number | boolean> = {};

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (FORBIDDEN_PII_KEYS.has(key.toLowerCase())) continue;
    if (typeof value === "string" && /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value)) {
      continue;
    }
    clean[key] = typeof value === "string" ? value.slice(0, 100) : value;
  }

  return clean;
}

/**
 * Fires a GA4 conversion/interaction event when analytics is active on the client.
 * Safe no-op when GA4 is unconfigured or running in excluded dev environments.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: AnalyticsEventParams
): void {
  if (typeof window === "undefined") return;
  if (!isAnalyticsEnabledForEnvironment()) return;

  const sanitized = sanitizeParams(params);
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, sanitized);
  }
}

export function openAnalyticsPreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
}
