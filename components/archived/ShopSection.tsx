import { MerchArt } from "@/components/MerchArt";

const shopItems = [
  "Webcam covers",
  "T-shirts",
  "Stickers",
  "Water bottles",
  "Hats",
] as const;

/**
 * Archived: not on the site. To bring it back, render it in app/page.tsx and add
 * { href: "/#shop", label: "SHOP" } to navLinks in lib/site.ts.
 */
export function ShopSection() {
  return (
    <section className="section" id="shop" aria-labelledby="shop-heading">
      <div className="site-shell">
        <h2 id="shop-heading">SHOP</h2>
        <p className="section-intro">Coming soon. First up:</p>
        <ul className="merch-grid">
          {shopItems.map((item) => (
            <li key={item}>
              <MerchArt kind={item} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
