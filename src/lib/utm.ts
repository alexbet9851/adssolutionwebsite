export type UtmData = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  landing_page?: string;
};

const STORAGE_KEY = "adssolutions_utm_v1";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
] as const;

export function captureAndGetUtm(): UtmData {
  if (typeof window === "undefined") return {};

  let stored: UtmData = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as UtmData;
    }
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const next: UtmData = { ...stored };
  let hasNewParams = false;

  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      next[key] = value;
      hasNewParams = true;
    }
  }

  if (!next.landing_page) {
    next.landing_page = `${window.location.pathname}${window.location.search}`;
  } else if (hasNewParams) {
    next.landing_page = `${window.location.pathname}${window.location.search}`;
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Игнорируем ошибки доступа к sessionStorage
  }

  return next;
}
