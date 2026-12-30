import type { Metadata } from "next";
import { ShortsCarousel } from "@/components/ShortsCarousel";
import { SitePage } from "@/components/SitePage";
import { VideoFormatArt } from "@/components/VideoFormatArt";
import { WatchLatestButton } from "@/components/WatchLatestButton";
import { youtubeUrl } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Watch | Cyberhanu",
  description: "Explainers, reactions, shorts, and video and audio interviews about cybersecurity and AI.",
};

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
    body: "Conversations with experts, built around one specific question. On video and audio.",
  },
] as const;

export default function Watch() {
  return (
    <SitePage
      title="Watch"
      intro="The first videos and audio interviews are on the way. Here's what to expect."
      action={
        <div className="hero-actions">
          <WatchLatestButton />
          <a
            className="btn btn-outline"
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Subscribe on YouTube
          </a>
        </div>
      }
    >
      <section className="section section-white" aria-labelledby="formats-heading">
        <div className="site-shell">
          <h2 id="formats-heading">What you&apos;ll find here</h2>
          <div className="video-grid">
            {videoFormats.map((format) => (
              <article className="layer-card" key={format.kind} data-reveal>
                <VideoFormatArt kind={format.kind} />
                <div className="layer-card-text">
                  <h3>{format.title}</h3>
                  <p>{format.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div data-reveal>
            <ShortsCarousel />
          </div>
        </div>
      </section>
    </SitePage>
  );
}
