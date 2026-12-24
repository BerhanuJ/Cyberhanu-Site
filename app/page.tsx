import { DefinitionPassage } from "@/components/DefinitionPassage";
import { HoverDefinition } from "@/components/HoverDefinition";
import { MerchArt } from "@/components/MerchArt";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  PortraitPlaceholder,
  VideoPlaceholder,
} from "@/components/PlaceholderArt";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { sampleDefinitions } from "@/lib/definitions";

const merchItems = [
  "Webcam covers",
  "T-shirts",
  "Stickers",
  "Water bottles",
  "Hats",
] as const;

const clubBenefits = [
  "Cyber Brew newsletters 24–72 hours early",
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
        <section className="hero site-shell" id="home" aria-labelledby="hero-heading">
          <div>
            <p className="eyebrow">Cyberhanu · Frisco, TX</p>
            <h1 id="hero-heading">Cybersecurity & AI that actually make sense.</h1>
            <p className="lede">
              Stories and diagrams that help you follow cybersecurity and AI
              without the jargon.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#videos">
                Watch the latest videos
              </a>
              <a className="btn btn-secondary" href="#club">
                Club Cyberhanu
              </a>
            </div>
          </div>
          <PortraitPlaceholder
            label="Photo placeholder for Berhanu Jacob"
            caption="A portrait of BJ will go here."
          />
        </section>

        <section className="section videos-section" id="videos" aria-labelledby="videos-heading">
          <div className="site-shell">
            <h2 id="videos-heading">Latest videos</h2>
            <p className="section-intro">
              Three recent videos will appear here. Titles, dates, and links are
              placeholders until the channel details are confirmed.
            </p>
            <div className="video-grid">
              {[1, 2, 3].map((slot) => (
                <VideoPlaceholder key={slot} slot={slot} />
              ))}
            </div>
          </div>
        </section>

        <section className="vision-band" id="vision" aria-labelledby="vision-heading">
          <div className="site-shell">
            <h2 className="vision-kicker" id="vision-heading">
              Vision
            </h2>
            <blockquote className="vision-quote">
              Telling the story of Cybersecurity through storytelling and
              diagrams, one video at a time. Bridging the technical gap.
            </blockquote>
          </div>
        </section>

        <section className="section brew-section" id="brew" aria-labelledby="brew-heading">
          <div className="site-shell brew-layout">
            <div className="brew-copy">
              <h2 id="brew-heading">The Cyber Brew</h2>
              <p className="section-intro">
                A cybersecurity newsletter for people who want the story behind
                the headline, in plain language.
              </p>
              <NewsletterForm />
            </div>
            <aside className="sample-issue" aria-label="Sample newsletter issue">
              <header className="sample-issue-masthead">
                <p>The Cyber Brew</p>
                <span>Sample issue</span>
              </header>
              <p className="sample-issue-note">
                A sample of a feature planned for newsletters and blog posts.
                Hover, focus, or tap a marked term for a plain-English
                explanation and a simple diagram.
              </p>
              <DefinitionPassage>
                <span className="sample-kicker">Sample passage</span>
                <p className="sample-passage">
                  A weekly recap might mention{" "}
                  <HoverDefinition definition={sampleDefinitions.xss} /> in a
                  comment box, or{" "}
                  <HoverDefinition definition={sampleDefinitions.domainHijacking} />{" "}
                  after someone takes over a registrar account. The goal is to
                  pause on the term, understand it, and keep reading.
                </p>
              </DefinitionPassage>
            </aside>
          </div>
        </section>

        <section className="section club-section" id="club" aria-labelledby="club-heading">
          <div className="site-shell club-layout">
            <div className="club-price-panel">
              <h2 id="club-heading">Club Cyberhanu</h2>
              <p className="section-intro">
                A paid community with one membership tier. Payment is not open
                yet.
              </p>
              <p className="club-price">
                <span>$9.99</span>
                <small>/ month</small>
              </p>
              <button className="btn btn-soon" type="button" disabled>
                Coming soon
              </button>
            </div>
            <ul className="benefit-list">
              {clubBenefits.map((benefit) => (
                <li key={benefit}>
                  <span className="benefit-mark" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section merch-section" id="merch" aria-labelledby="merch-heading">
          <div className="site-shell">
            <h2 id="merch-heading">Merch</h2>
            <p className="section-intro">
              Webcam covers, T-shirts, stickers, water bottles, and hats are
              planned. The shop is coming soon.
            </p>
            <div className="merch-grid">
              {merchItems.map((item) => (
                <article className="merch-card" key={item}>
                  <MerchArt kind={item} />
                  <strong>{item}</strong>
                  <span>Coming soon</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-heading">
          <div className="site-shell about-layout">
            <PortraitPlaceholder
              label="Photo placeholder for the About section"
              caption="About photo coming soon."
            />
            <div className="about-copy">
              <h2 id="about-heading">About</h2>
              <p>
                Berhanu Jacob (BJ) is a cybersecurity professional and
                YouTuber based in Frisco, TX. On his channel, Cyberhanu, he
                brings lessons from the field through explanations and deep
                dives into what&apos;s happening in cybersecurity and AI. His
                style blends motion graphics with cinematic videography to
                bridge the gap between technical concepts and non-technical
                audiences.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-band" id="contact" aria-labelledby="contact-heading">
          <div className="site-shell">
            <h2 id="contact-heading">Contact</h2>
            <p>
              For notes, questions, or collaboration, write to{" "}
              <a href="mailto:bj@cyberhanu.com">bj@cyberhanu.com</a>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
