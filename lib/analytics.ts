type ClarityCall = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    clarity?: ClarityCall;
    dataLayer?: unknown[];
  }
}

const clarityProjectId = "zwsj4fx7fp";
const tagManagerId = "GTM-K88BZ2WL";

/** Staging, previews and local work stay out of the live analytics. */
const liveHosts = ["cyberhanu.com", "www.cyberhanu.com"];

let started = false;

/** Loads Clarity and Google Tag Manager. Call only after the visitor has accepted analytics. */
export function startAnalytics() {
  if (started || !liveHosts.includes(window.location.hostname)) {
    return;
  }
  started = true;
  startClarity();
  startTagManager();
}

/** Clears the analytics cookies, then reloads so the page runs without the tools. */
export function stopAnalytics() {
  if (!started) {
    return;
  }
  window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  gtag("consent", "update", { analytics_storage: "denied" });
  clearGoogleCookies();
  window.location.reload();
}

function startClarity() {
  const queue: ClarityCall = (...args) => {
    (queue.q ??= []).push(args);
  };
  window.clarity = queue;
  queue("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  loadScript(`https://www.clarity.ms/tag/${clarityProjectId}`);
}

function startTagManager() {
  // Consent has to be set before the container loads.
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${tagManagerId}`);
}

// Google's tag only reads commands pushed as an `arguments` object, not an array.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(...command: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

function clearGoogleCookies() {
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}
