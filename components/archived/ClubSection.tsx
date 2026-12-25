const clubBenefits = [
  "The Cyber Brew 24–72 hours early",
  "Exclusive merch drops and discounts",
  "Giveaways",
];

/**
 * Archived: not on the site. To bring it back, render it in app/page.tsx and add
 * { href: "/#club", label: "Club Cyberhanu" } to navLinks in lib/site.ts.
 */
export function ClubSection() {
  return (
    <section className="section club-section" id="club" aria-labelledby="club-heading">
      <div className="site-shell club-layout">
        <div>
          <h2 id="club-heading">Club Cyberhanu</h2>
          <p className="section-intro">
            A paid community for people who want to get closer to the channel.
          </p>
          <ul className="benefit-list">
            {clubBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
        <div className="club-card">
          <p className="club-price">
            $9.99 <small>/ month</small>
          </p>
          <p>One membership. Everything included.</p>
          <p className="soon">Opening soon</p>
        </div>
      </div>
    </section>
  );
}
