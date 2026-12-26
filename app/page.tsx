import { BrandCarousel } from "@/components/BrandCarousel";
import { DefinitionPassage } from "@/components/DefinitionPassage";
import { EncryptionBoard } from "@/components/EncryptionBoard";
import { HeroVideo } from "@/components/HeroVideo";
import { HoverDefinition } from "@/components/HoverDefinition";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PortraitPlaceholder } from "@/components/PlaceholderArt";
import { ShortsCarousel } from "@/components/ShortsCarousel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VideoFormatArt } from "@/components/VideoFormatArt";
import { sampleDefinitions } from "@/lib/definitions";
import { contactEmail } from "@/lib/site";
import { youtubeUrl } from "@/lib/youtube";

const approach = [
  {
    title: "Start with a story",
    body: "Every video opens on a real scenario, event or question. The definitions can wait.",
  },
  {
    title: "Draw it out",
    body: "Whiteboard breakdowns and motion graphics show how the pieces connect, step by step.",
  },
  {
    title: "Compare it to real life",
    body: "Security layers work like a building's front door, badge desk and locked office.",
  },
];

const videoFormats = [
  {
    kind: "explainers",
    title: "Explainers",
    body: "One technical idea, taken apart until it's clear.",
  },
  {
    kind: "reactions",
    title: "Reactions",
    body: "What's happening in cybersecurity and AI, and why it matters.",
  },
  {
    kind: "interviews",
    title: "Interviews",
    body: "Conversations with experts, built around one specific question.",
  },
] as const;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader overVideo />
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <HeroVideo />
          <div className="site-shell">
            <div className="hero-copy">
              <p className="name-tag">
                Hi, I&apos;m Berhanu Jacob!
                <svg viewBox="0 0 101 45" aria-hidden="true">
                  <path fillRule="evenodd" d="M100 22L29.2 24.1L34.3 32.3L26.1 27.2L24 44L21.9 27.2L13.7 32.3L18.8 24.1L2 22L18.8 19.9L13.7 11.7L21.9 16.8L24 0L26.1 16.8L34.3 11.7L29.2 19.9zM24 19a3 3 0 1 0 0 6 3 3 0 1 0 0-6z" />
                  <path d="M90 36L58.3 37.4L60 42.9L56 38.7L52 42.9L53.7 37.4L45 36L53.7 34.6L52 29.1L56 33.3L60 29.1L58.3 34.6z" />
                </svg>
              </p>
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
                <a
                  className="btn btn-primary"
                  href="/latest-video"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch Latest Video
                </a>
              </div>
            </div>
          </div>
        </section>

        <BrandCarousel />

        <section className="vision-band" id="vision" aria-label="Vision">
          <div className="site-shell">
            <p>
              Telling the story of cybersecurity through{" "}
              <span className="highlight">storytelling and diagrams</span>, one
              video at a time.
            </p>
          </div>
        </section>

        <section className="section section-white" id="about" aria-labelledby="about-heading">
          <div className="site-shell about-layout">
            <PortraitPlaceholder />
            <div className="prose">
              <h2 id="about-heading">
                Tech&apos;s most important conversations are getting lost in jargon.
              </h2>
              <p>
                I&apos;m Berhanu Jacob, BJ for short. I work in cybersecurity,
                and I grew up in Sacramento.
              </p>
              <p>
                On Cyberhanu I bring lessons from the field and turn them into
                stories anyone can understand, without dumbing them down. The
                style mixes motion graphics with cinematic video, so you can see
                how something works as well as hear about it.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="approach" aria-labelledby="approach-heading">
          <div className="site-shell approach-layout">
            <div>
              <h2 id="approach-heading">How I break it down</h2>
              <ul className="approach-list">
                {approach.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <EncryptionBoard />
          </div>
        </section>

        <section className="section section-white" id="videos" aria-labelledby="videos-heading">
          <div className="site-shell">
            <div className="section-head">
              <div>
                <h2 id="videos-heading">Videos</h2>
                <p className="section-intro">
                  The first videos are on the way. Here&apos;s what to expect.
                </p>
              </div>
              <a
                className="btn btn-primary"
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Subscribe on YouTube
              </a>
            </div>
            <div className="video-grid">
              {videoFormats.map((format) => (
                <article key={format.kind}>
                  <VideoFormatArt kind={format.kind} />
                  <h3>{format.title}</h3>
                  <p>{format.body}</p>
                </article>
              ))}
            </div>
            <ShortsCarousel />
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="site-shell contact-layout">
            <h2 id="contact-heading">Work with me</h2>
            <div>
              <p>
                For speaking, sponsorships, partnerships, or a question about
                something you saw on the channel, send me a note.
              </p>
              <a className="contact-email" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </div>
          </div>
        </section>

        <section className="brew-section" id="brew" aria-labelledby="brew-heading">
          <div className="site-shell brew-layout">
            <div>
              <h2 id="brew-heading">Get The Cyber&nbsp;Brew in your inbox</h2>
              <p className="section-intro">
                A cybersecurity newsletter for people who want the story behind
                the headline.
              </p>
              <NewsletterForm />
            </div>
            <aside className="sample-issue" aria-label="Try a sample from The Cyber Brew">
              <p className="sample-lead">Tough term? Hover or tap it.</p>
              <DefinitionPassage>
                <p className="sample-passage">
                  A weekly recap might mention{" "}
                  <HoverDefinition definition={sampleDefinitions.xss} /> in a
                  comment box, or{" "}
                  <HoverDefinition definition={sampleDefinitions.domainHijacking} />{" "}
                  after someone takes over a registrar account.
                </p>
              </DefinitionPassage>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
