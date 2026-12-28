import type { Metadata } from "next";
import Link from "next/link";
import { Placeholder } from "@/components/Placeholder";
import { Portrait } from "@/components/Portrait";
import { SitePage } from "@/components/SitePage";
import { SocialIcon } from "@/components/SocialIcon";
import { StoryTimeline } from "@/components/StoryTimeline";
import { newsletter, newsletterLink, socialLinks } from "@/lib/site";
import { storyMoments } from "@/lib/story";

export const metadata: Metadata = {
  title: "About | Cyberhanu",
  description: "Meet Berhanu Jacob, the cybersecurity professional and YouTuber behind Cyberhanu.",
};

const whyCards: { title: string; body: string; link?: { href: string; label: string } }[] = [
  {
    title: "The videos",
    body: "Short and long-form videos on what's happening in cybersecurity and AI.",
    link: { href: "/watch", label: "Watch" },
  },
  {
    title: newsletter.name,
    body: newsletter.description,
    link: newsletterLink,
  },
  {
    title: "The security quiz",
    body: "Find out how good your security hygiene is.",
  },
];

export default function About() {
  return (
    <SitePage
      title="About me"
      intro="Telling the story of cybersecurity through storytelling and diagrams, one video at a time."
    >
      <section className="section section-white" aria-labelledby="who-heading">
        <div className="site-shell about-layout">
          <Portrait />
          <div className="prose about-panel" data-reveal>
            <h2 id="who-heading">Who is Berhanu Jacob?</h2>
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
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="note-heading">
        <div className="site-shell">
          <div className="note-card" data-reveal>
            <h2 id="note-heading">A note from BJ</h2>
            <Placeholder>
              <p>
                Open with something personal: what frustrated you about how
                people talk about cybersecurity.
              </p>
              <p>Then what you decided to do about it, in your own words.</p>
              <p>Close with a promise to the person reading.</p>
            </Placeholder>
            <p className="note-sign">BJ</p>
          </div>
        </div>
      </section>

      <section className="section story-section" aria-labelledby="story-heading">
        <div className="site-shell">
          <div className="center-head" data-reveal>
            <h2 id="story-heading">How it started</h2>
            <p className="section-intro">Tap through the moments that led to Cyberhanu.</p>
          </div>
          <div data-reveal>
            <StoryTimeline moments={storyMoments} />
          </div>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="why-heading">
        <div className="site-shell">
          <div className="center-head" data-reveal>
            <h2 id="why-heading">Why Cyberhanu</h2>
            <Placeholder>
              <p className="mission">One line on your mission goes here.</p>
            </Placeholder>
          </div>
          <ul className="why-grid">
            {whyCards.map((card) => (
              <li key={card.title} data-reveal>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                {card.link ? (
                  <Link href={card.link.href}>{card.link.label}</Link>
                ) : (
                  <span className="why-soon">Coming soon</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="follow-heading">
        <div className="site-shell">
          <div className="center-head" data-reveal>
            <h2 id="follow-heading">Follow along</h2>
          </div>
          <ul className="follow-grid">
            {socialLinks.map((social) => (
              <li key={social.label} data-reveal>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  <SocialIcon network={social.label} />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SitePage>
  );
}
