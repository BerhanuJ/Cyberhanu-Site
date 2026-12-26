"use client";

import { useEffect, useRef, useState } from "react";

/** Silent looping hero video. Visitors who ask for reduced motion see the still until they press play. */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    // Some browsers refuse autoplay, for example in low-power mode. The still and play button remain.
    video.play().catch(() => {});
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <div className="hero-media">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/media/hero-poster.jpg"
        width={1280}
        height={960}
        aria-label="A man smiles outside a glass building, then the camera pulls back until the Earth is seen from space."
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/media/hero-small.mp4" type="video/mp4" media="(max-width: 640px)" />
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
      <button
        className="hero-toggle"
        type="button"
        aria-label={playing ? "Pause background video" : "Play background video"}
        onClick={toggle}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={playing ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5l11 7-11 7z"} />
        </svg>
      </button>
    </div>
  );
}
