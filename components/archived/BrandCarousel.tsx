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

/**
 * Archived: not on the site. BJ hopes to work with these companies but hasn't yet, so
 * check that the heading is true before rendering it again in app/page.tsx.
 *
 * Slides on its own. Pointing at it pauses it, and it stays still for reduced motion.
 */
export function BrandCarousel() {
  return (
    <section className="brand-band" aria-labelledby="brands-heading">
      <div className="site-shell">
        <h2 id="brands-heading">Brands I&apos;ve worked with</h2>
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
