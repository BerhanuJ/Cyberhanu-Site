"use client";

import { useEffect, useRef, useState } from "react";
import { QuizAreas } from "@/components/QuizAreas";
import type { exampleResults } from "@/lib/quiz";

const HOLD = 2200;
const COUNT = 800;

/**
 * Home's example results. They count from one example to the next while the card is on screen, and
 * wait while the mouse is over it. Reduced motion and screen readers get the first example only.
 */
export function QuizExample({ examples }: { examples: typeof exampleResults }) {
  const figure = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(examples[0]);

  useEffect(() => {
    const card = figure.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let onScreen = false;
    let hovered = false;
    let counting = false;
    let timer = 0;
    let frame = 0;

    const wait = () => {
      window.clearTimeout(timer);
      // A count that has started always finishes, so the card never stops between two examples.
      if (onScreen && !hovered && !counting) timer = window.setTimeout(count, HOLD);
    };

    const count = () => {
      const from = examples[index];
      index = (index + 1) % examples.length;
      const to = examples[index];
      const start = performance.now();
      counting = true;

      const step = (now: number) => {
        const progress = Math.min(Math.max((now - start) / COUNT, 0), 1);
        const eased = 1 - (1 - progress) ** 3;
        const between = (a: number, b: number) => Math.round(a + (b - a) * eased);
        setShown({
          score: between(from.score, to.score),
          areas: to.areas.map((area, i) => ({
            ...area,
            percent: between(from.areas[i].percent, area.percent),
          })),
        });
        if (progress < 1) {
          frame = requestAnimationFrame(step);
        } else {
          counting = false;
          wait();
        }
      };
      frame = requestAnimationFrame(step);
    };

    const hover = (event: PointerEvent) => {
      // A tap has no "leave" to rely on, so only a mouse pauses the card.
      if (event.pointerType !== "mouse") return;
      hovered = event.type === "pointerenter";
      wait();
    };

    const views = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        wait();
      },
      { threshold: 0.4 },
    );
    views.observe(card);
    card.addEventListener("pointerenter", hover);
    card.addEventListener("pointerleave", hover);

    return () => {
      views.disconnect();
      card.removeEventListener("pointerenter", hover);
      card.removeEventListener("pointerleave", hover);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [examples]);

  const [first] = examples;

  return (
    <figure className="quiz-example" data-reveal ref={figure}>
      <div className="quiz-example-score" aria-hidden="true">
        <p>Your score is</p>
        <p>{shown.score}%</p>
      </div>
      <div className="quiz-example-areas">
        <h3>Here’s how it breaks down</h3>
        <p className="sr-only">
          Example score: {first.score}%.{" "}
          {first.areas.map((area) => `${area.topic}: ${area.percent}%`).join(", ")}.
        </p>
        <div aria-hidden="true">
          <QuizAreas areas={shown.areas} />
        </div>
        <figcaption>These are example scores. Yours come from your answers.</figcaption>
      </div>
    </figure>
  );
}
