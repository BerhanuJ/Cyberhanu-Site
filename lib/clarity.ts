type ClarityCall = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    clarity?: ClarityCall;
  }
}

const projectId = "zwsj4fx7fp";

/** Staging, previews and local work stay out of the live analytics. */
const liveHosts = ["cyberhanu.com", "www.cyberhanu.com"];

/** Loads Microsoft Clarity. Call only after the visitor has accepted analytics. */
export function startClarity() {
  if (window.clarity || !liveHosts.includes(window.location.hostname)) {
    return;
  }

  const queue: ClarityCall = (...args) => {
    (queue.q ??= []).push(args);
  };
  window.clarity = queue;
  queue("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${projectId}`;
  document.head.appendChild(script);
}

/** Clears Clarity's cookies, then reloads so the page runs without it. */
export function stopClarity() {
  if (!window.clarity) {
    return;
  }
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  window.location.reload();
}
