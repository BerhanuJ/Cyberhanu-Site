import { useCallback, useEffect, useState } from "react";
import { blankView, type Beat, type View } from "@/lib/certificates-lesson";

type Position = { index: number; elapsed: number };

const start: Position = { index: 0, elapsed: 0 };
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Plays a list of beats once. The last beat stays on screen. */
export function usePlayer() {
  const [run, setRun] = useState<{ id: number; beats: Beat[]; still: boolean }>({ id: 0, beats: [], still: false });
  const [position, setPosition] = useState(start);

  const play = useCallback((beats: Beat[]) => {
    setPosition(start);
    setRun(({ id }) => ({ id: id + 1, beats, still: reducedMotion() }));
  }, []);

  useEffect(() => {
    if (run.beats.length < 2) return;
    let { index, elapsed } = start;
    let last: number | null = null;
    let frame = requestAnimationFrame(function step(now) {
      // A hidden tab gets no frames, so the gap when it comes back is capped.
      elapsed += last === null ? 0 : Math.min(now - last, 100);
      last = now;
      if (elapsed >= run.beats[index].ms) {
        index += 1;
        elapsed = 0;
      }
      setPosition({ index, elapsed });
      if (index < run.beats.length - 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [run]);

  const beat: Beat | undefined = run.beats[position.index];
  const view = run.beats
    .slice(0, position.index + 1)
    .reduce<View>((sum, { set }) => ({ ...sum, ...set }), blankView);

  return {
    play,
    view,
    beat,
    done: run.beats.length > 0 && position.index === run.beats.length - 1,
    /** With reduced motion, things wait at the end of their trip instead of travelling. */
    progress: beat && !run.still ? Math.min(position.elapsed / (beat.ms || 1), 1) : 1,
  };
}
