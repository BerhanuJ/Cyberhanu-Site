import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AboutPicture } from "@/components/AboutPicture";
import { ArrowGlow } from "@/components/ArrowGlow";
import { MovingLine } from "@/components/MovingLine";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageFrame } from "@/components/PageFrame";
import { Placeholder } from "@/components/Placeholder";
import { Portrait } from "@/components/Portrait";
import { SocialIcon } from "@/components/SocialIcon";
import { StoryTimeline } from "@/components/StoryTimeline";
import { WatchLatestButton } from "@/components/WatchLatestButton";
import { aboutPhotos, questions, securityOrder } from "@/lib/about";
import { newsletter, newsletterLink, socialLinks, type SocialNetwork } from "@/lib/site";
import { storyMoments } from "@/lib/story";
import "./about.css";

export const metadata: Metadata = {
  title: "About | Cyberhanu",
  description: "Meet Berhanu Jacob, the cybersecurity professional and YouTuber behind Cyberhanu.",
};

const mailIcon = (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path
      d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const shieldIcon = (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path
      d="M12 2.5 4 5.5v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10v-6zM8.5 12l2.5 2.5 4.5-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const whyCards: {
  icon: ReactNode;
  title: string;
  body: string;
  link: { href: string; label: string };
}[] = [
  {
    icon: <SocialIcon network="YouTube" />,
    title: "The videos",
    body: "Short and long-form videos on what’s happening in cybersecurity and AI.",
    link: { href: "/watch", label: "Watch" },
  },
  {
    icon: shieldIcon,
    title: "The quiz",
    body: "Ten quick questions, a score from 0 to 100%, and the fixes to make first.",
    link: { href: "/quiz", label: "Take the quiz" },
  },
  {
    icon: mailIcon,
    title: newsletter.name,
    body: newsletter.description,
    link: newsletterLink,
  },
];

const socialNotes: Record<SocialNetwork, { note: string; action: string }> = {
  YouTube: { note: "Short and long-form videos", action: "Subscribe" },
  Instagram: { note: "@cyberhanu", action: "Follow" },
  Threads: { note: "@cyberhanu", action: "Follow" },
};

/** Marks words Claude drafted. Remove it once BJ has approved them. */
function DraftTag() {
  return <p className="placeholder-tag about-draft">Draft for BJ to review</p>;
}

export default function About() {
  return (
    <PageFrame>
      <main className="about-page" id="main">
        <section className="page-hero glow glow-settle about-hero" aria-labelledby="page-heading">
          <ArrowGlow settle />
          <div className="site-shell meet-layout">
            <div className="prose">
              <h1 id="page-heading">
                Meet <span className="meet-name">BJ</span>
              </h1>
              <p>
                I&apos;m BJ. I grew up in Sacramento and studied health science.
                Now I work in cybersecurity and make videos that turn confusing
                tech into plain English.
              </p>
              <div className="hero-actions">
                <WatchLatestButton />
                <Link className="btn btn-outline" href={newsletterLink.href}>
                  {newsletterLink.label}
                </Link>
              </div>
            </div>
            <Portrait />
          </div>
        </section>

        <MovingLine text="confusing tech in plain English" />

        <section className="about-section" aria-labelledby="who-heading">
          <div className="site-shell">
            <div className="about-box about-who" data-reveal>
              <h2 id="who-heading">
                Who is <span className="title-label">Berhanu Jacob?</span>
              </h2>
              <div className="about-tilt">
                <AboutPicture photo={aboutPhotos.who} />
              </div>
              <div className="about-bio">
                <p>
                  Berhanu Jacob (BJ) is a cybersecurity professional and YouTuber
                  based in Dallas, TX. Through Cyberhanu, he makes short and
                  long-form videos that explain and dive deep into what&apos;s
                  happening in cybersecurity and AI.
                </p>
                <p>
                  His style blends motion graphics with cinematic videography to
                  make technical concepts click for non-technical audiences. BJ
                  holds a BS in Health Science from Sacramento State.
                </p>
                <p className="about-role">Cybersecurity Professional &amp; YouTuber</p>
              </div>
            </div>

            <div className="about-box about-note" data-reveal>
              <h2 id="note-heading">A note from BJ</h2>
              <Placeholder>
                <p>
                  Open with something personal: what frustrated you about how
                  people talk about cybersecurity.
                </p>
                <details>
                  <summary>Keep reading</summary>
                  <p>Then what you decided to do about it, in your own words.</p>
                  <p>Close with a promise to the person reading.</p>
                  <p className="about-sign">BJ</p>
                </details>
              </Placeholder>
            </div>
          </div>
        </section>

        <section className="about-section story-section" aria-labelledby="story-heading">
          <div className="site-shell">
            <div className="about-head" data-reveal>
              <h2 id="story-heading">
                How it <span className="title-label">started</span>
              </h2>
              <p>Tap through the moments that led to Cyberhanu.</p>
            </div>
            <div data-reveal>
              <StoryTimeline moments={storyMoments} />
            </div>
            <div className="about-versus" data-reveal>
              <figure className="about-frame">
                <span className="about-corner">Then</span>
                <AboutPicture photo={aboutPhotos.then} />
              </figure>
              <span className="about-vs">vs</span>
              <figure className="about-frame">
                <span className="about-corner">Now</span>
                <AboutPicture photo={aboutPhotos.now} />
              </figure>
            </div>
          </div>
        </section>

        <section className="about-section about-light" aria-labelledby="why-heading">
          <div className="site-shell">
            <div className="about-head about-mission" data-reveal>
              <h2 id="why-heading">Why Cyberhanu</h2>
              <Placeholder>
                <p>
                  “One line on your <span className="title-label">mission goes here.”</span>
                </p>
              </Placeholder>
            </div>
            <ul className="about-why">
              {whyCards.map((card) => (
                <li key={card.title} data-reveal>
                  <span className="about-icon">{card.icon}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <Link href={card.link.href}>{card.link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-section" aria-labelledby="order-heading">
          <div className="site-shell">
            <div className="about-head" data-reveal>
              <h2 id="order-heading">
                <span className="keep-case">BJ’s</span>{" "}
                <span className="title-label">security order</span>
              </h2>
              <p>Five habits, in the order to fix them.</p>
              <DraftTag />
            </div>
            <ol className="about-list about-steps">
              {securityOrder.map((step, index) => (
                <li key={step.title} data-reveal>
                  <details name="security-order" open={index === 0}>
                    <summary>
                      <span className="about-number">{index + 1}</span>
                      {step.title}
                    </summary>
                    <p>{step.body}</p>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about-section" aria-labelledby="follow-heading">
          <div className="site-shell">
            <div className="about-head" data-reveal>
              <h2 id="follow-heading">
                More ways to <span className="title-label">follow along</span>
              </h2>
            </div>
            <ul className="about-follow">
              {socialLinks.map((social) => (
                <li key={social.label} data-reveal>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    <span className="about-icon">
                      <SocialIcon network={social.label} />
                    </span>
                    <span>
                      <strong>{social.label}</strong>
                      {socialNotes[social.label].note}
                    </span>
                    <span className="about-action">{socialNotes[social.label].action}</span>
                  </a>
                </li>
              ))}
              <li data-reveal>
                <Link href={newsletterLink.href}>
                  <span className="about-icon">{mailIcon}</span>
                  <span>
                    <strong>{newsletter.name}</strong>
                    BJ’s newsletter
                  </span>
                  <span className="about-action">Join</span>
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="about-section" aria-labelledby="questions-heading">
          <div className="site-shell">
            <div className="about-head" data-reveal>
              <h2 id="questions-heading">
                Frequently <span className="title-label">asked</span>
              </h2>
              <DraftTag />
            </div>
            <ul className="about-list about-questions">
              {questions.map((item) => (
                <li key={item.question} data-reveal>
                  <details name="questions">
                    <summary>{item.question}</summary>
                    <p>
                      {item.answer}
                      {item.link ? (
                        <>
                          {" "}
                          <Link href={item.link.href}>{item.link.label}</Link>
                        </>
                      ) : null}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-closing" aria-labelledby="closing-heading">
          <div className="site-shell about-closing-layout">
            <div className="about-tilt">
              <AboutPicture photo={aboutPhotos.closing} />
            </div>
            <div>
              <h2 id="closing-heading">
                How good is your <span className="title-label">security hygiene?</span>
              </h2>
              <p>Answer 10 quick questions and find out what to fix first.</p>
            </div>
            <Link className="btn btn-primary" href="/quiz">
              Take the quiz
            </Link>
          </div>
        </section>

        <section className="about-press about-light" aria-labelledby="press-heading">
          <div className="site-shell about-press-layout">
            <div>
              <h2 id="press-heading">
                Media and <span className="title-label">press</span>
              </h2>
              <p>Want BJ for an interview, a podcast or a story? Get in touch.</p>
            </div>
            <Link className="btn btn-primary" href="/contact">
              Contact Me
            </Link>
          </div>
        </section>

        <section className="signup-strip" aria-labelledby="brew-heading">
          <div className="site-shell signup-strip-inner">
            <div>
              <h2 id="brew-heading" className="keep-case">
                {newsletter.name}
              </h2>
              <p>{newsletter.description}</p>
            </div>
            <NewsletterForm layout="strip" />
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
