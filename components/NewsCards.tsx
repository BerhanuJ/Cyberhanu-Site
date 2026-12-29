"use client";

import { useEffect, useRef } from "react";
import { news, type NewsStory } from "@/lib/news";

/** Pixels per second. */
const SPEED = 38;
/** How long the row waits after a swipe or scroll before it drifts again. */
const REST = 1500;
const COLORS = 4;

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Neighbors never share a color, also where the last card meets the first. */
function colorOf(index: number) {
  const color = index % COLORS;
  return index === news.length - 1 && color === 0 ? 2 : color;
}

function NewsCard({ story, color, copy }: { story: NewsStory; color: number; copy: boolean }) {
  return (
    <li aria-hidden={copy || undefined}>
      <a
        className={`news-card news-card-${color}`}
        href={story.href}
        target="_blank"
        rel="noopener noreferrer"
        // Copies can be clicked, but keyboards and screen readers get each story once.
        tabIndex={copy ? -1 : undefined}
      >
        <span className="news-topic">{story.topic}</span>
        <h3>{story.title}</h3>
        <p>{story.summary}</p>
        <span className="news-meta">
          <span>{story.source}</span>
          <time dateTime={story.date}>{dateFormat.format(new Date(story.date))}</time>
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </li>
  );
}

/**
 * A row of article cards that drifts sideways without end. It is a normal scrolling row, so it
 * can be swiped. The cards are rendered three times and the visitor is kept in the middle set.
 * It holds still under a mouse, with keyboard focus, off screen and for reduced motion.
 */
export function NewsCards() {
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.children as HTMLCollectionOf<HTMLElement>;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovered = false;
    let focused = false;
    let touched = false;
    let frame = 0;
    let last = 0;
    let restUntil = 0;
    let position = 0;

    /** Moves by whole sets, which looks identical, to stay in the middle one. */
    function recenter() {
      const width = cards[news.length].offsetLeft - cards[0].offsetLeft;
      const left = track!.scrollLeft;
      const centered = width + (((left % width) + width) % width);
      if (Math.abs(centered - left) > 1) track!.scrollLeft = centered;
      position = track!.scrollLeft;
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const elapsed = Math.min(now - last, 100);
      last = now;
      // The row is not where the drift left it, so the visitor moved it.
      if (Math.abs(track!.scrollLeft - position) > 1.5) {
        position = track!.scrollLeft;
        restUntil = now + REST;
      }
      if (touched || focused || now < restUntil) return;
      if (restUntil) {
        restUntil = 0;
        recenter();
      }
      if (hovered || still.matches) return;
      position += (SPEED * elapsed) / 1000;
      track!.scrollLeft = position;
      const width = cards[news.length].offsetLeft - cards[0].offsetLeft;
      if (position >= width * 2) {
        position -= width;
        track!.scrollLeft = position;
      }
    }

    recenter();
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    view.observe(track);

    const listeners = new AbortController();
    const options = { signal: listeners.signal, passive: true };
    track.addEventListener("pointerenter", (event) => (hovered = event.pointerType === "mouse"), options);
    track.addEventListener("pointerleave", () => (hovered = false), options);
    track.addEventListener("touchstart", () => (touched = true), options);
    for (const end of ["touchend", "touchcancel"] as const) {
      track.addEventListener(
        end,
        () => {
          touched = false;
          restUntil = performance.now() + REST;
        },
        options,
      );
    }
    track.addEventListener(
      "focusin",
      (event) => {
        const card = event.target as HTMLElement;
        focused = card.matches(":focus-visible");
        // Browsers leave a card that is already half in view cut off.
        if (focused) card.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      },
      options,
    );
    track.addEventListener("focusout", () => (focused = false), options);

    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      listeners.abort();
    };
  }, []);

  return (
    <ul className="news-track" ref={trackRef}>
      {[0, 1, 2].flatMap((set) =>
        news.map((story, index) => (
          <NewsCard key={`${set}-${story.href}`} story={story} color={colorOf(index)} copy={set !== 1} />
        )),
      )}
    </ul>
  );
}
