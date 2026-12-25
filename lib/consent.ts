/** The visitor's analytics choice, kept in their own browser. */
export type Consent = "granted" | "denied";

// Change this key when the tools or purposes change, so everyone is asked again.
const storageKey = "cyberhanu-analytics-consent-2";
const listeners = new Set<() => void>();
let memory: Consent | null = null;

export function readConsent(): Consent | null {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch {
    return memory;
  }
}

export function saveConsent(consent: Consent | null) {
  memory = consent;
  try {
    if (consent) {
      localStorage.setItem(storageKey, consent);
    } else {
      localStorage.removeItem(storageKey);
    }
  } catch {
    // Storage is blocked, so the choice lasts for this page view only.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeToConsent(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
