/**
 * Cookie / storage consent store.
 *
 * Consent is kept in localStorage under CONSENT_STORAGE_KEY. Bump CONSENT_VERSION
 * whenever the categories or their meaning change; older saved choices are then
 * treated as missing and the banner is shown again.
 */

export type OptionalCategory = "analytics" | "marketing";

export interface ConsentPreferences {
  version: number;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  /** ISO timestamp of when the choice was saved. */
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = "cc-consent";
export const CONSENT_VERSION = 1;

/** Dispatched on window to open the settings dialog (e.g. from the footer). */
export const OPEN_SETTINGS_EVENT = "cc:open-cookie-settings";
/** Dispatched on window after consent is saved in this tab. */
export const CONSENT_CHANGED_EVENT = "cc:consent-changed";

export function parseConsent(raw: string | null): ConsentPreferences | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (
      value &&
      value.version === CONSENT_VERSION &&
      typeof value.analytics === "boolean" &&
      typeof value.marketing === "boolean" &&
      typeof value.updatedAt === "string"
    ) {
      return { version: CONSENT_VERSION, necessary: true, analytics: value.analytics, marketing: value.marketing, updatedAt: value.updatedAt };
    }
  } catch {
    // Corrupt value: treat as no choice.
  }
  return null;
}

/** Raw stored string, or null. Never throws (storage can be blocked). */
export function readRawConsent(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveConsent(choice: { analytics: boolean; marketing: boolean }): void {
  const value: ConsentPreferences = {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage blocked: the choice applies for this page view only.
    memoryFallback = JSON.stringify(value);
  }
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
}

/** Used only when localStorage is unavailable, so the banner can still close. */
let memoryFallback: string | null = null;

export function getConsentSnapshot(): string | null {
  return readRawConsent() ?? memoryFallback;
}

export function subscribeToConsent(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CONSENT_CHANGED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CONSENT_CHANGED_EVENT, callback);
  };
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
