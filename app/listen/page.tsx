import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/SitePage";
import { episodes } from "@/lib/episodes";
import { newsletterLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Listen | Cyberhanu",
  description: "Audio episodes about cybersecurity and AI.",
};

export default function Listen() {
  return (
    <SitePage
      title="Listen"
      intro="Cybersecurity and AI stories for your ears. The first episodes are on the way."
      action={
        <div className="hero-actions">
          <Link className="btn btn-primary" href={newsletterLink.href}>
            {newsletterLink.label}
          </Link>
        </div>
      }
    >
      <section className="section section-white" aria-labelledby="episodes-heading">
        <div className="site-shell">
          <h2 id="episodes-heading">Episodes</h2>
          <ul className="episode-list">
            {episodes.map((episode, index) => (
              <li key={index}>
                <svg className="episode-play" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="24" r="24" />
                  <path d="M19 15l15 9-15 9z" />
                </svg>
                <h3>
                  {episode.href ? (
                    <a href={episode.href} target="_blank" rel="noopener noreferrer">
                      {episode.title}
                    </a>
                  ) : (
                    episode.title
                  )}
                </h3>
                <svg className="episode-wave" viewBox="0 0 200 40" aria-hidden="true">
                  <path d="M4 16v8M16 10v20M28 4v32M40 12v16M52 17v6M64 8v24M76 3v34M88 11v18M100 15v10M112 6v28M124 13v14M136 17v6M148 9v22M160 4v32M172 12v16M184 16v8M196 18v4" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SitePage>
  );
}
