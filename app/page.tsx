import Link from "next/link";
import { ArrowGlow } from "@/components/ArrowGlow";
import { FactList } from "@/components/FactList";
import { HeroVideo } from "@/components/HeroVideo";
import { MovingLine } from "@/components/MovingLine";
import { NewsCards } from "@/components/NewsCards";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageFrame } from "@/components/PageFrame";
import { Portrait } from "@/components/Portrait";
import { QuestionForm } from "@/components/QuestionForm";
import { QuizPromo } from "@/components/QuizPromo";
import { ShortsCarousel } from "@/components/ShortsCarousel";
import { WatchLatestButton } from "@/components/WatchLatestButton";
import { canSendQuestions, newsletter } from "@/lib/site";

export default function Home() {
  return (
    <PageFrame>
      <main className="home" id="main">
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <HeroVideo />
          <div className="site-shell">
            <div className="hero-copy">
              <p className="name-tag">Hi, I&apos;m BJ!</p>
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
                <WatchLatestButton className="btn btn-large btn-jump" />
              </div>
            </div>
          </div>
        </section>

        <MovingLine text="don’t get hacked" />

        <div className="glow">
          <ArrowGlow settle />
          <section className="vision-band" id="vision" aria-label="Vision">
            <div className="site-shell">
              <p data-reveal>
                Telling the story of cybersecurity through{" "}
                <span className="highlight">storytelling and diagrams</span>, one
                video at a time.
              </p>
            </div>
          </section>
        </div>

        <section className="section section-white" id="about" aria-labelledby="about-heading">
          <div className="site-shell meet-layout">
            <div className="prose" data-reveal>
              <h2 id="about-heading">
                Meet <span className="meet-name">BJ</span>
              </h2>
              <p>
                I&apos;m BJ. I grew up in Sacramento and studied health science.
                Now I work in cybersecurity and make videos that turn confusing
                tech into plain English.
              </p>
              <Link className="btn btn-royal section-link" href="/about">
                Read My Story
              </Link>
            </div>
            <Portrait />
          </div>
        </section>

        <section className="news" id="news" aria-labelledby="news-heading">
          <h2 id="news-heading" data-reveal>
            Real threats, <span className="title-label">real talk</span>
          </h2>
          <NewsCards />
        </section>

        <section className="section facts" id="facts" aria-labelledby="facts-heading">
          <div className="site-shell">
            <h2 id="facts-heading" data-reveal>
              Cybersecurity by the numbers
            </h2>
            <FactList />
          </div>
        </section>

        <QuizPromo />

        <section className="section" id="watch" aria-labelledby="watch-heading">
          <div className="site-shell">
            <div className="section-head" data-reveal>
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
            <div data-reveal>
              <ShortsCarousel />
            </div>
          </div>
        </section>

        <section className="question-band" id="ask" aria-labelledby="ask-heading">
          <div className="site-shell question-layout">
            <div data-reveal>
              <h2 id="ask-heading">Got a cybersecurity question?</h2>
              <p>Send it my way. It might become a future video.</p>
            </div>
            <QuestionForm canSend={canSendQuestions()} />
          </div>
        </section>

        <section className="signup-strip" id="brew" aria-labelledby="brew-heading">
          <div className="site-shell signup-strip-inner">
            <div>
              <h2 id="brew-heading">{newsletter.name}</h2>
              <p>{newsletter.description}</p>
            </div>
            <NewsletterForm layout="strip" />
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
