import { DefinitionPassage } from "@/components/DefinitionPassage";
import { EncryptionBoard } from "@/components/EncryptionBoard";
import { HoverDefinition } from "@/components/HoverDefinition";
import { MerchArt } from "@/components/MerchArt";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PortraitPlaceholder } from "@/components/PlaceholderArt";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VideoFormatArt } from "@/components/VideoFormatArt";
import { sampleDefinitions } from "@/lib/definitions";
import { contactEmail, youtubeUrl } from "@/lib/site";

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

const merchItems = [
  "Webcam covers",
  "T-shirts",
  "Stickers",
  "Water bottles",
  "Hats",
] as const;

const clubBenefits = [
  "The Cyber Brew 24–72 hours early",
  "Exclusive merch drops and discounts",
  "Giveaways",
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <div className="site-shell hero-layout">
            <div>
              <p className="hero-hello">Hi, I&apos;m BJ.</p>
              <h1 id="hero-heading">
                Cybersecurity &amp; AI that actually{" "}
                <span className="marked">
                  make sense.
                  <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 13C70 4 190 3 296 9" />
                  </svg>
                </span>
              </h1>
              <p className="lede">
                I&apos;m a cybersecurity professional telling the stories behind
                cybersecurity, AI and emerging tech, with diagrams instead of
                jargon.
              </p>
              <div className="hero-actions">
                <a className="btn btn-warm" href="#brew">
                  Get The Cyber Brew
                </a>
                <a className="btn btn-outline" href="#videos">
                  See the videos
                </a>
              </div>
            </div>
            <EncryptionBoard />
          </div>
        </section>

        <section className="vision-band" id="vision" aria-label="Vision">
          <div className="site-shell">
            <p>
              Telling the story of cybersecurity through storytelling and
              diagrams, one video at a time.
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
                I grew up in Sacramento, and I make videos from Frisco, TX.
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
          <div className="site-shell">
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
          </div>
        </section>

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

        <section className="section" id="merch" aria-labelledby="merch-heading">
          <div className="site-shell">
            <h2 id="merch-heading">Merch</h2>
            <p className="section-intro">The shop is coming soon. First up:</p>
            <ul className="merch-grid">
              {merchItems.map((item) => (
                <li key={item}>
                  <MerchArt kind={item} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section-white" id="contact" aria-labelledby="contact-heading">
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
