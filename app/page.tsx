import Link from "next/link";
import { ArrowGlow } from "@/components/ArrowGlow";
import { EncryptionBoard } from "@/components/EncryptionBoard";
import { HeroVideo } from "@/components/HeroVideo";
import { PageFrame } from "@/components/PageFrame";
import { Portrait } from "@/components/Portrait";
import { ShortsCarousel } from "@/components/ShortsCarousel";
import { WatchLatestButton } from "@/components/WatchLatestButton";
import { blueLook } from "@/lib/look";
import { newsletterLink } from "@/lib/site";

export default function Home() {
  return (
    <PageFrame overDark>
      <main id="main">
        <section className="hero" id="home" data-under-header aria-labelledby="hero-heading">
          <HeroVideo />
          <div className="site-shell">
            <div className="hero-copy">
              <p className="name-tag">Hi, I&apos;m Berhanu Jacob!</p>
              <h1 id="hero-heading">
                Cybersecurity and AI that actually{" "}
                <span className="marked">
                  make sense
                  <svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 15C48 9 112 6 172 5c42-1 88 0 122 3 5 1 5 6 0 6-26 0-52 0-80 2 10 0 20 1 29 2 5 1 4 6-1 6-46-3-92-3-138-1-32 1-64 4-94 3-6 0-6-5-1-6 18-3 38-5 58-7-20 1-42 4-62 7-6 1-8-4-3-5z" />
                  </svg>
                </span>
              </h1>
              <div className="hero-actions">
                <WatchLatestButton />
                <Link className="btn btn-outline" href={newsletterLink.href}>
                  {newsletterLink.label}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className={blueLook ? "glow glow-home" : undefined}>
          {blueLook ? <ArrowGlow startsBlack /> : null}
          <section className="vision-band" id="vision" aria-label="Vision">
            <div className="site-shell">
              <p>
                Telling the story of cybersecurity through{" "}
                <span className="highlight">storytelling and diagrams</span>, one
                video at a time.
              </p>
            </div>
          </section>
        </div>

        <section className="section section-white" id="about" aria-labelledby="about-heading">
          <div className="site-shell about-layout">
            <Portrait />
            <div className="prose">
              <h2 id="about-heading">
                Tech&apos;s most important conversations are getting lost in jargon.
              </h2>
              <p>
                I&apos;m Berhanu Jacob, BJ for short. I work in cybersecurity,
                and I grew up in Sacramento.
              </p>
              <Link className="btn btn-primary section-link" href="/about">
                More about me
              </Link>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="approach-heading">
          <div className="site-shell approach-layout">
            <div className="prose">
              <h2 id="approach-heading">How I break it down</h2>
              <p>Start with a story, draw it out, then compare it to real life.</p>
              <Link className="btn btn-primary section-link" href="/about#approach">
                See how it works
              </Link>
            </div>
            <EncryptionBoard />
          </div>
        </section>

        <section className="section section-white" id="watch" aria-labelledby="watch-heading">
          <div className="site-shell">
            <div className="section-head">
              <div>
                <h2 id="watch-heading">Watch</h2>
                <p className="section-intro">
                  Explainers, reactions and interviews are on the way.
                </p>
              </div>
              <Link className="btn btn-primary" href="/watch">
                See what&apos;s coming
              </Link>
            </div>
            <ShortsCarousel />
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="site-shell contact-layout">
            <h2 id="contact-heading">Work with me</h2>
            <div>
              <p>Speaking, sponsorships, partnerships and questions are all welcome.</p>
              <Link className="btn btn-primary section-link" href="/contact">
                Contact Me
              </Link>
            </div>
          </div>
        </section>

        <section className="brew-section" id="brew" aria-labelledby="brew-heading">
          <div className="site-shell contact-layout">
            <h2 id="brew-heading">Get The Cyber&nbsp;Brew in your inbox</h2>
            <div>
              <p>
                A cybersecurity newsletter for people who want the story behind
                the headline.
              </p>
              <Link className="btn btn-primary section-link" href="/newsletter">
                Join Newsletter
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
