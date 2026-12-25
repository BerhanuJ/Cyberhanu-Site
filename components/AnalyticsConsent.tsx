"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { startAnalytics, stopAnalytics } from "@/lib/analytics";
import { readConsent, saveConsent, subscribeToConsent } from "@/lib/consent";

export function AnalyticsConsent() {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    readConsent,
    () => "unknown" as const,
  );

  useEffect(() => {
    if (consent === "granted") {
      startAnalytics();
    }
    if (consent === "denied") {
      stopAnalytics();
    }
  }, [consent]);

  if (consent !== null) {
    return null;
  }

  return (
    <section className="consent" aria-label="Analytics choice">
      <p>
        Can I use Microsoft Clarity and Google Analytics to see how people use
        this site? They record clicks, scrolling and page visits, and set cookies.{" "}
        <Link href="/privacy">Privacy details</Link>
      </p>
      <div className="consent-actions">
        <button className="btn btn-primary btn-small" type="button" onClick={() => saveConsent("granted")}>
          Accept
        </button>
        <button className="btn btn-primary btn-small" type="button" onClick={() => saveConsent("denied")}>
          Decline
        </button>
      </div>
    </section>
  );
}
