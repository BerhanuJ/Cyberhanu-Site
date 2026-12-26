"use client";

import { useState } from "react";
import { brands } from "@/lib/brands";

/** Enough repeats that one group is wider than a large screen, so the loop never shows a gap. */
const repeats = Math.max(2, Math.ceil(12 / brands.length));
const group = Array.from({ length: repeats }, () => brands).flat();

function BrandGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {group.map((brand, index) => (
        <li key={index} aria-hidden={index >= brands.length || undefined}>
          {brand.mark ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={brand.mark} />
            </svg>
          ) : null}
          {brand.name}
        </li>
      ))}
    </ul>
  );
}

export function BrandCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="brand-band" aria-labelledby="brands-heading" data-paused={paused}>
      <div className="site-shell brand-head">
        <h2 id="brands-heading">Brands I&apos;ve worked with</h2>
        <button
          className="round-button motion-only"
          type="button"
          aria-label={paused ? "Play brand carousel" : "Pause brand carousel"}
          onClick={() => setPaused((value) => !value)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={paused ? "M8 5l11 7-11 7z" : "M9 6v12M15 6v12"} />
          </svg>
        </button>
      </div>
      <div className="brand-window">
        <div className="brand-track">
          <BrandGroup />
          <BrandGroup hidden />
        </div>
      </div>
    </section>
  );
}
