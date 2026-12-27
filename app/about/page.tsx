import type { Metadata } from "next";
import Image from "next/image";
import { EncryptionBoard } from "@/components/EncryptionBoard";
import { SitePage } from "@/components/SitePage";
import portrait from "@/public/media/berhanu-jacob.jpg";

export const metadata: Metadata = {
  title: "About | Cyberhanu",
  description: "Meet Berhanu Jacob and see how Cyberhanu breaks down cybersecurity and AI.",
};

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

export default function About() {
  return (
    <SitePage
      title="About me"
      intro="Telling the story of cybersecurity through storytelling and diagrams, one video at a time."
    >
      <section className="section section-white" aria-labelledby="story-heading">
        <div className="site-shell about-layout">
          <figure className="portrait-figure">
            <Image
              className="portrait"
              src={portrait}
              alt="Berhanu Jacob smiling, in a navy suit, white shirt and red tie"
              sizes="(max-width: 420px) 90vw, 24rem"
              placeholder="blur"
            />
            <figcaption>
              <strong>Berhanu Jacob</strong>
              Cybersecurity Professional &amp; YouTuber
            </figcaption>
          </figure>
          <div className="prose">
            <h2 id="story-heading">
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
    </SitePage>
  );
}
