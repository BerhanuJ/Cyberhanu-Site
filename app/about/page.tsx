import type { Metadata } from "next";
import { Portrait } from "@/components/Portrait";
import { SitePage } from "@/components/SitePage";

export const metadata: Metadata = {
  title: "About | Cyberhanu",
  description: "Meet Berhanu Jacob, the cybersecurity professional and YouTuber behind Cyberhanu.",
};

export default function About() {
  return (
    <SitePage
      title="About me"
      intro="Telling the story of cybersecurity through storytelling and diagrams, one video at a time."
    >
      <section className="section section-white" aria-labelledby="story-heading">
        <div className="site-shell about-layout">
          <Portrait />
          <div className="prose about-panel" data-reveal>
            <h2 id="story-heading">
              Tech&apos;s most important conversations are getting lost in jargon.
            </h2>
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
    </SitePage>
  );
}
