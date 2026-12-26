"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { shorts, type Short } from "@/lib/shorts";

const count = shorts.length;
const advanceEvery = 4000;

function prefersStill() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ShortCard({ short, copy }: { short: Short; copy: boolean }) {
  const content = (
    <>
      {short.thumbnail ? <Image src={short.thumbnail} alt="" fill sizes="232px" /> : null}
      <svg className="short-play" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5l11 7-11 7z" />
      </svg>
      <p>{short.title}</p>
    </>
  );

  return short.href ? (
    <a className="short-card" href={short.href} target="_blank" rel="noopener noreferrer" inert={copy}>
      {content}
    </a>
  ) : (
    <div className="short-card" aria-hidden={copy || undefined}>
      {content}
    </div>
  );
}

/**
 * Endless carousel. The cards are rendered three times and the visitor is kept in
 * the middle set: once scrolling settles in an outer set, it jumps back by one set,
 * which looks identical.
 */
export function ShortsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  const step = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.children as HTMLCollectionOf<HTMLElement>;
    const cardWidth = cards[1].offsetLeft - cards[0].offsetLeft;
    const setWidth = cardWidth * count;
    let target = (targetRef.current ?? Math.round(track.scrollLeft / cardWidth)) + direction;
    // Fast clicking can outrun the settle step below, so move back a set first.
    if (target >= count * 2) {
      track.scrollTo({ left: track.scrollLeft - setWidth, behavior: "instant" });
      target -= count;
    } else if (target < 1) {
      track.scrollTo({ left: track.scrollLeft + setWidth, behavior: "instant" });
      target += count;
    }
    targetRef.current = target;
    track.scrollTo({ left: target * cardWidth, behavior: prefersStill() ? "instant" : "smooth" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.children as HTMLCollectionOf<HTMLElement>;
    const setWidth = () => cards[count].offsetLeft - cards[0].offsetLeft;
    let settle: ReturnType<typeof setTimeout>;

    function onScroll() {
      clearTimeout(settle);
      settle = setTimeout(() => {
        targetRef.current = null;
        const width = setWidth();
        if (track!.scrollLeft < width - 1) {
          track!.scrollTo({ left: track!.scrollLeft + width, behavior: "instant" });
        } else if (track!.scrollLeft >= width * 2 - 1) {
          track!.scrollTo({ left: track!.scrollLeft - width, behavior: "instant" });
        }
      }, 140);
    }

    track.scrollTo({ left: setWidth(), behavior: "instant" });
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(settle);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!playing || held || prefersStill()) return;
    const timer = setInterval(() => step(1), advanceEvery);
    return () => clearInterval(timer);
  }, [playing, held, step]);

  return (
    <div
      className="shorts"
      role="region"
      aria-roledescription="carousel"
      aria-labelledby="shorts-heading"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="shorts-head">
        <h3 id="shorts-heading">Shorts</h3>
        <div className="shorts-controls">
          <button
            className="round-button motion-only"
            type="button"
            aria-label={playing ? "Pause shorts carousel" : "Play shorts carousel"}
            onClick={() => setPlaying((value) => !value)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={playing ? "M9 6v12M15 6v12" : "M8 5l11 7-11 7z"} />
            </svg>
          </button>
          <button className="round-button" type="button" aria-label="Previous short" onClick={() => step(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button className="round-button" type="button" aria-label="Next short" onClick={() => step(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div className="shorts-track" ref={trackRef}>
        {[0, 1, 2].flatMap((set) =>
          shorts.map((short, index) => (
            <ShortCard key={`${set}-${index}`} short={short} copy={set !== 1} />
          )),
        )}
      </div>
    </div>
  );
}
