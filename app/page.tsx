import { DefinitionPassage } from "@/components/DefinitionPassage";
import { HoverDefinition } from "@/components/HoverDefinition";
import { LookSwitcher } from "@/components/LookSwitcher";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { sampleDefinitions } from "@/lib/definitions";

const merchItems = [
  "Webcam covers",
  "T-shirts",
  "Stickers",
  "Water bottles",
  "Hats",
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <LookSwitcher />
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
          <div className="photo-placeholder" role="img" aria-label="Photo placeholder for Berhanu Jacob">
            <div>
              <strong>Photo placeholder</strong>
              A portrait of BJ will go here.
            </div>
          </div>
        </section>

        <section className="section" id="videos" aria-labelledby="videos-heading">
          <div className="site-shell">
            <h2 id="videos-heading">Latest videos</h2>
            <p className="section-intro">
              Three recent videos will appear here. Titles, dates, and links are
              placeholders until the channel details are confirmed.
            </p>
            <div className="video-grid">
              {[1, 2, 3].map((slot) => (
                <div className="video-placeholder" key={slot}>
                  <div>
                    <strong>Video placeholder {slot}</strong>
                    16:9 thumbnail coming soon
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="vision" aria-labelledby="vision-heading">
          <div className="site-shell">
            <h2 id="vision-heading">Vision</h2>
            <blockquote className="vision-panel vision-quote">
              Telling the story of Cybersecurity through storytelling and
              diagrams, one video at a time. Bridging the technical gap.
            </blockquote>
          </div>
        </section>

        <section className="section" id="brew" aria-labelledby="brew-heading">
          <div className="site-shell">
            <h2 id="brew-heading">The Cyber Brew</h2>
            <div className="brew-panel">
              <p className="section-intro">
                A cybersecurity newsletter for people who want the story behind
                the headline, in plain language.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </section>

        <section className="section" id="definitions" aria-labelledby="definitions-heading">
          <div className="site-shell">
            <h2 id="definitions-heading">Hover definitions</h2>
            <p className="section-intro">
              A sample of a feature planned for newsletters and blog posts.
              Hover, focus, or tap a marked term for a plain-English explanation
              and a simple diagram.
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
          </div>
        </section>

        <section className="section" id="club" aria-labelledby="club-heading">
          <div className="site-shell">
            <h2 id="club-heading">Club Cyberhanu</h2>
            <div className="club-panel">
              <p className="section-intro">
                A paid community with one membership tier. Payment is not open
                yet.
              </p>
              <p className="club-price">$9.99 / month</p>
              <ul className="benefit-list">
                <li>Cyber Brew newsletters 24–72 hours early</li>
                <li>Exclusive merch drops and discounts</li>
                <li>Giveaways</li>
              </ul>
              <button className="btn btn-soon" type="button" disabled>
                Coming soon
              </button>
            </div>
          </div>
        </section>

        <section className="section" id="merch" aria-labelledby="merch-heading">
          <div className="site-shell">
            <h2 id="merch-heading">Merch</h2>
            <p className="section-intro">
              Webcam covers, T-shirts, stickers, water bottles, and hats are
              planned. The shop is coming soon.
            </p>
            <div className="merch-grid">
              {merchItems.map((item) => (
                <div className="merch-card" key={item}>
                  <strong>{item}</strong>
                  <span>Coming soon</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="site-shell">
            <h2 id="about-heading">About</h2>
            <div className="about-grid">
              <div
                className="photo-placeholder"
                role="img"
                aria-label="Photo placeholder for the About section"
              >
                <div>
                  <strong>Photo placeholder</strong>
                  About photo coming soon.
                </div>
              </div>
              <div className="about-copy">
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
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="site-shell">
            <h2 id="contact-heading">Contact</h2>
            <div className="contact-panel">
              <p>
                For notes, questions, or collaboration, write to{" "}
                <a href="mailto:bj@cyberhanu.com">bj@cyberhanu.com</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
