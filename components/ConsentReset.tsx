"use client";

import { saveConsent } from "@/lib/consent";

/** Brings the analytics question back so the visitor can change their answer. */
export function ConsentReset() {
  return (
    <button className="link-button" type="button" onClick={() => saveConsent(null)}>
      Change analytics choice
    </button>
  );
}
