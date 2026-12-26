"use client";

import { useEffect, useRef } from "react";

/** Silent looping hero video. Visitors who ask for reduced motion see the still. */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    // Some browsers refuse autoplay, for example in low-power mode. The still remains.
    video.play().catch(() => {});
  }, []);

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
      >
        <source
          src="/media/hero-portrait.mp4"
          type="video/mp4"
          media="(max-width: 640px) and (orientation: portrait)"
        />
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
