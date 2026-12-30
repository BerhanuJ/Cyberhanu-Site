"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Placeholder } from "@/components/Placeholder";
import type { StoryMoment } from "@/lib/story";

/** A story told one moment at a time: pick a moment, or step through with Back and Next. */
export function StoryTimeline({ moments }: { moments: StoryMoment[] }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = moments.length - 1;

  function show(index: number) {
    setCurrent(index);
    // On a phone the row of moments scrolls sideways. Scrolls only the row, never the page.
    const tab = tabs.current[index];
    const row = tab?.parentElement;
    if (tab && row) {
      row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 });
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    show(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="story">
      <div className="story-tabs" role="tablist" aria-label="Moments" onKeyDown={onKeyDown}>
        {moments.map((moment, index) => (
          <button
            key={moment.tab}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`moment-tab-${index}`}
            aria-controls={`moment-${index}`}
            aria-selected={index === current}
            tabIndex={index === current ? 0 : -1}
            onClick={() => show(index)}
          >
            {moment.tab}
          </button>
        ))}
      </div>
      <div className="story-card">
        {/* All moments share one grid cell, so the card keeps its height. */}
        <div className="story-panels">
          {moments.map((moment, index) => {
            const text = (
              <>
                <p className="story-when">{moment.when}</p>
                <h3>{moment.title}</h3>
                <p>{moment.body}</p>
              </>
            );
            return (
              <div
                key={moment.tab}
                className="story-panel"
                role="tabpanel"
                id={`moment-${index}`}
                aria-labelledby={`moment-tab-${index}`}
                data-current={index === current}
              >
                {moment.placeholder ? <Placeholder>{text}</Placeholder> : text}
              </div>
            );
          })}
        </div>
        <div className="story-controls">
          <button
            type="button"
            className="btn btn-outline"
            disabled={current === 0}
            onClick={() => show(current - 1)}
          >
            Back
          </button>
          <span aria-live="polite">
            {current + 1} of {moments.length}
          </span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => show(current === last ? 0 : current + 1)}
          >
            {current === last ? "Start over" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
