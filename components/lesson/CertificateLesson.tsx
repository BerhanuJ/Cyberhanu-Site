"use client";

import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { Scene, type Camera } from "@/components/lesson/Scene";
import { usePlayer } from "@/components/lesson/usePlayer";
import {
  certificateParts,
  checkList,
  sandbox,
  steps,
  type Choice,
  type Place,
  type Switches,
} from "@/lib/certificates-lesson";

const wide = { width: 1000, height: 640, centerY: 0.545, turn: 28, least: 8, most: 60 };
/** Phones look along the wire more, so it runs up the screen instead of across. */
const narrow = { width: 750, height: 840, centerY: 0.56, turn: 52, least: 36, most: 68 };

const phone = "(max-width: 640px)";
const watchPhone = (changed: () => void) => {
  const query = window.matchMedia(phone);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

const switchLabels: { id: keyof Switches; label: string }[] = [
  { id: "attacker", label: "Attacker in the middle" },
  { id: "certificate", label: "Website has a certificate" },
  { id: "ignore", label: "I ignore warnings" },
];

function CheckMark({ state }: { state?: "pass" | "fail" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {state ? <path d={state === "pass" ? "M5 13l5 5 9-11" : "M6 6l12 12M18 6L6 18"} /> : null}
    </svg>
  );
}

export function CertificateLesson() {
  const lesson = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const drag = useRef<{ x: number; turned: number } | null>(null);

  const isPhone = useSyncExternalStore(watchPhone, () => window.matchMedia(phone).matches, () => false);
  const [current, setCurrent] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [part, setPart] = useState<(typeof certificateParts)[number] | null>(null);
  const [switches, setSwitches] = useState<Switches>({ attacker: true, certificate: true, ignore: false });
  const [turned, setTurned] = useState(0);
  const { play, view, beat, done, progress } = usePlayer();

  const step = steps[current];
  const lens = isPhone ? narrow : wide;
  const turn = Math.min(Math.max(lens.turn + turned, lens.least), lens.most);
  const camera: Camera = { width: lens.width, height: lens.height, centerY: lens.centerY, phone: isPhone, turn };
  const places: Place[] =
    step.kind === "sandbox" && switches.attacker ? ["client", "attacker", "server"] : step.places;

  const choose = (choice: Choice) => {
    setChosen(choice.id);
    play(choice.beats);
  };

  const goTo = (index: number) => {
    const next = steps[index];
    setCurrent(index);
    setFurthest(Math.max(furthest, index));
    setPart(null);
    setChosen(next.autoplay ? next.choices[0].id : null);
    play(next.autoplay ? next.choices[0].beats : []);
    heading.current?.focus({ preventScroll: true });
    if (lesson.current && lesson.current.getBoundingClientRect().top < 0) lesson.current.scrollIntoView();
  };

  const flip = (id: keyof Switches) => {
    setSwitches({ ...switches, [id]: !switches[id] });
    play([]);
  };

  const look = (by: number) =>
    setTurned(Math.min(Math.max(turn - lens.turn + by, lens.least - lens.turn), lens.most - lens.turn));

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, turned: turn - lens.turn };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current) setTurned(drag.current.turned + (event.clientX - drag.current.x) * 0.2);
  };
  const endDrag = () => {
    drag.current = null;
  };

  const offers = step.after && (done || chosen !== step.choices[0].id) ? step.after : null;
  const note = step.kind === "card" ? (part?.text ?? step.start) : (beat?.note ?? step.start);

  return (
    <div className="lesson" ref={lesson}>
      <div className="lesson-head">
        <p className="lesson-count">
          Step {current + 1} of {steps.length}
        </p>
        <h2 ref={heading} tabIndex={-1}>
          {step.title}
        </h2>
      </div>

      <div className="lesson-stage">
        {step.kind === "card" ? (
          <div className="stage-canvas stage-card">
            <div className="cert">
              <p className="cert-title">Website certificate</p>
              {certificateParts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-part={item.id}
                  aria-pressed={part?.id === item.id}
                  onClick={() => setPart(item)}
                >
                  <span>{item.label}</span>
                  <b>{item.value}</b>
                </button>
              ))}
              <svg className="cert-seal" viewBox="0 0 48 60" aria-hidden="true">
                <path d="M14 36v22l10-7 10 7V36" />
                <circle cx="24" cy="24" r="21" />
                <path className="cert-tick" d="M15 25l7 7 12-15" />
              </svg>
            </div>
          </div>
        ) : (
          <div className="stage-view">
          <div
            className="stage-canvas"
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <Scene
              camera={camera}
              places={places}
              view={view}
              traveller={beat?.move ? { ...beat.move, progress } : undefined}
              title={`3D diagram: ${step.title}`}
            />
          </div>
            <div className="stage-turn">
            <button type="button" aria-label="Turn the diagram left" onClick={() => look(-10)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" aria-label="Turn the diagram right" onClick={() => look(10)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          </div>
        )}

        <div className="stage-controls">
          {step.kind === "checks" ? (
            <ul className="stage-checks">
              {checkList.map(({ id, label }) => {
                const state = view.checks[id];
                return (
                  <li key={id} data-state={state ?? "waiting"}>
                    <CheckMark state={state} />
                    {label}
                    <span className="sr-only">{state === "pass" ? ": passed" : state === "fail" ? ": failed" : ""}</span>
                  </li>
                );
              })}
            </ul>
          ) : null}

          <p className="stage-note" aria-live="polite">
            {note}
          </p>

          {step.kind === "sandbox" ? (
            <div className="stage-switches">
              {switchLabels.map(({ id, label }) => (
                <button key={id} type="button" role="switch" aria-checked={switches[id]} onClick={() => flip(id)}>
                  <i aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          ) : null}

          <div className="stage-actions">
            {step.kind === "sandbox" ? (
              <button className="btn btn-primary btn-small" type="button" onClick={() => play(sandbox(switches))}>
                Send the message
              </button>
            ) : null}
            {offers?.map((choice) => (
              <button key={choice.id} className="stage-choice" type="button" aria-pressed={chosen === choice.id} onClick={() => choose(choice)}>
                {choice.label}
              </button>
            ))}
            {step.choices.length === 1
              ? step.choices.map((choice) => (
                  <button
                    key={choice.id}
                    className={step.autoplay ? "stage-choice stage-quiet" : "btn btn-primary btn-small"}
                    type="button"
                    onClick={() => choose(choice)}
                  >
                    {choice.label}
                  </button>
                ))
              : step.choices.map((choice) => (
                  <button key={choice.id} className="stage-choice" type="button" aria-pressed={chosen === choice.id} onClick={() => choose(choice)}>
                    {choice.label}
                  </button>
                ))}
          </div>
        </div>
      </div>

      <div className="lesson-text">
        {step.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="lesson-key">
          <b>Key idea</b>
          {step.keyIdea}
        </p>
        <div className="lesson-nav">
          {current > 0 ? (
            <button className="btn btn-outline" type="button" onClick={() => goTo(current - 1)}>
              Back
            </button>
          ) : null}
          {current < steps.length - 1 ? (
            <button className="btn btn-primary" type="button" onClick={() => goTo(current + 1)}>
              Next: {steps[current + 1].label}
            </button>
          ) : (
            <button className="btn btn-outline" type="button" onClick={() => goTo(0)}>
              Start again
            </button>
          )}
        </div>
      </div>

      <ol className="lesson-steps" aria-label="Steps in this lesson">
        {steps.map(({ label }, index) => (
          <li key={label} data-done={index < current || index < furthest || undefined}>
            <button type="button" aria-current={index === current ? "step" : undefined} onClick={() => goTo(index)}>
              <span>{index + 1}</span>
              <span className="lesson-step-label">{label}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
