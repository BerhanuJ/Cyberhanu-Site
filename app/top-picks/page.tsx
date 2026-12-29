import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowGlow } from "@/components/ArrowGlow";
import { BlogClosing } from "@/components/BlogClosing";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageFrame } from "@/components/PageFrame";
import { Portrait } from "@/components/Portrait";
import { TopPicksBrowser, TopPicksView } from "@/components/TopPicksBrowser";
import { newsletter, topPicks } from "@/lib/site";
import { picks } from "@/lib/top-picks";
import "./top-picks.css";

export const metadata: Metadata = {
  title: `${topPicks.label} | Cyberhanu`,
  description: topPicks.description,
  // Kept out of search engines while there are samples.
  robots: picks.every((pick) => pick.link) ? undefined : { index: false },
};

const hasPartners = picks.some((pick) => pick.partner);

/** Drafts. BJ has to confirm that each one is true. */
const promises = [
  "I use it, or I’d tell my family to",
  "If it stops being good, it comes off",
  hasPartners ? "Partner links are always marked" : "Nobody paid to be on this list",
];

export default function TopPicks() {
  return (
    <PageFrame>
      <main className="picks-page" id="main">
        <section className="page-hero glow glow-settle picks-hero" aria-labelledby="page-heading">
          <ArrowGlow settle />
          <div className="site-shell">
            <p className="picks-label">Trusted resources</p>
            <h1 id="page-heading">
              <span className="keep-case">BJ’s</span> <span className="title-label">top picks</span>
            </h1>
            <p className="page-intro">{topPicks.description}</p>
            <p className="picks-why">
              {hasPartners ? "Some are partner links, so BJ may earn a commission at no cost to you. " : null}
              <a href="#trust">Why trust this list?</a>
            </p>
            {/* The topic is in the address, which only the browser knows. */}
            <Suspense fallback={<TopPicksView />}>
              <TopPicksBrowser />
            </Suspense>
          </div>
        </section>

        <section className="picks-trust" id="trust" aria-labelledby="trust-heading">
          <div className="site-shell picks-trust-layout">
            <Portrait />
            <div data-reveal>
              <h2 id="trust-heading">Why trust this list?</h2>
              <p className="placeholder-tag">Placeholder for your own words</p>
              <blockquote>
                “One or two sentences on how you choose what goes on this page, and what gets something kicked off it.”
              </blockquote>
              <p className="placeholder-tag">Drafts for BJ to confirm</p>
              <ul className="picks-promises">
                {promises.map((promise) => (
                  <li key={promise}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4.5 12.5 10 18 19.5 6.5" />
                    </svg>
                    {promise}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="signup-strip" aria-labelledby="brew-heading">
          <div className="site-shell signup-strip-inner">
            <div>
              <h2 id="brew-heading">{newsletter.name}</h2>
              <p>{newsletter.description}</p>
            </div>
            <NewsletterForm layout="strip" />
          </div>
        </section>

        <BlogClosing lead="Got the tools?" />
      </main>
    </PageFrame>
  );
}
