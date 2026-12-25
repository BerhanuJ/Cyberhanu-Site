"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { startClarity, stopClarity } from "@/lib/clarity";
import { readConsent, saveConsent, subscribeToConsent } from "@/lib/consent";

export function AnalyticsConsent() {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    readConsent,
    () => "unknown" as const,
  );

  useEffect(() => {
    if (consent === "granted") {
      startClarity();
    }
    if (consent === "denied") {
      stopClarity();
    }
  }, [consent]);

  if (consent !== null) {
    return null;
  }

  return (
    <section className="consent" aria-label="Analytics choice">
      <p>
        Can I use Microsoft Clarity to see how people use this site? It records
        clicks, scrolling and page visits, and sets cookies.{" "}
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
