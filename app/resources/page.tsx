import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/SitePage";
import { newsletter, quiz } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources | Cyberhanu",
  description: "The Cyberhanu blog, The CyberBrew newsletter and the security hygiene quiz, in one place.",
};

export default function Resources() {
  return (
    <SitePage
      title="Resources"
      intro="Cybersecurity and AI stories to read, and a quiz to check your own habits."
    >
      <section className="section section-white" aria-label="All resources">
        <div className="site-shell resource-grid">
          <article className="layer-card" data-reveal>
            <svg className="format-art post-art" viewBox="0 0 320 180" aria-hidden="true">
              <path className="art-accent" d="M40 48h150" />
              <path d="M40 80h240M40 104h240M40 128h160" />
            </svg>
            <div className="layer-card-text">
              <h2>Blog</h2>
              <p>Cybersecurity and AI stories in writing. The first posts are on the way.</p>
              <Link className="btn btn-primary section-link" href="/blog">
                Go to the blog
              </Link>
            </div>
          </article>
          <article className="layer-card" data-reveal>
            <svg className="format-art post-art" viewBox="0 0 320 180" aria-hidden="true">
              <path className="art-solid" d="M96 42h128a8 8 0 0 1 8 8v80a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8V50a8 8 0 0 1 8-8z" />
              <path className="art-accent" d="M91 46l69 52 69-52" />
            </svg>
            <div className="layer-card-text">
              <h2>Newsletter</h2>
              <p>
                {newsletter.name}: {newsletter.description}
              </p>
              <Link className="btn btn-primary section-link" href="/newsletter">
                Join Newsletter
              </Link>
            </div>
          </article>
          <article className="layer-card" data-reveal>
            <svg className="format-art post-art" viewBox="0 0 320 180" aria-hidden="true">
              <path className="art-solid" d="M160 34l48 16v36c0 30-20 48-48 60-28-12-48-30-48-60V50z" />
              <path className="art-accent" d="M138 88l16 16 30-32" />
            </svg>
            <div className="layer-card-text">
              <h2>Security Hygiene Quiz</h2>
              <p>
                {quiz.question} {quiz.description}
              </p>
              <Link className="btn btn-primary section-link" href="/quiz">
                Take the quiz
              </Link>
            </div>
          </article>
        </div>
      </section>
    </SitePage>
  );
}
