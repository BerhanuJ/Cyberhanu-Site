"use client";

import { useEffect, useRef, useState } from "react";
import { QuizResultsForm } from "@/components/QuizResultsForm";
import { quizQuestions, scoreQuiz, type QuizAnswers } from "@/lib/quiz";

/**
 * One question at a time, then the score. Answers stay in the page unless the visitor
 * asks for the results by email. The mask attribute keeps the text out of Clarity's replays.
 */
export function SecurityQuiz({ canEmail }: { canEmail: boolean }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(0);

  // Moves keyboards and screen readers to the new question, but not on arrival.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    heading.current?.focus({ preventScroll: true });
    // Leave the page still while the top of the card is in comfortable view.
    const card = heading.current?.closest(".quiz-card");
    const top = card?.getBoundingClientRect().top ?? 0;
    if (top < 90 || top > window.innerHeight * 0.4) card?.scrollIntoView({ block: "start" });
  }, [step]);

  const total = quizQuestions.length;

  if (step >= total) {
    const { score, level, areas, fixes } = scoreQuiz(answers);
    return (
      <div className="quiz-card" data-clarity-mask="true">
        <div className="quiz-score">
          <p className="quiz-percent">{score}%</p>
          <div>
            <h2 ref={heading} tabIndex={-1}>
              <span className="sr-only">Your score is {score}%. </span>
              {level.title}
            </h2>
            <p>{level.summary}</p>
          </div>
        </div>

        <QuizResultsForm answers={answers} canEmail={canEmail} />

        {fixes.length > 0 ? (
          <>
            <h3>{fixes.length === 1 ? "Your next fix" : "Fix these first"}</h3>
            <ol className="quiz-fixes">
              {fixes.slice(0, 3).map((fix) => (
                <li key={fix.id}>
                  <strong>{fix.topic}</strong>
                  <p>{fix.tip}</p>
                </li>
              ))}
            </ol>
          </>
        ) : null}

        <h3>Your score by area</h3>
        <ul className="quiz-areas">
          {areas.map((area) => (
            <li key={area.id}>
              <span>{area.topic}</span>
              <span className="quiz-bar" aria-hidden="true">
                <span style={{ width: `${area.percent}%` }} />
              </span>
              <span>{area.percent}%</span>
            </li>
          ))}
        </ul>

        <button
          className="btn btn-primary"
          type="button"
          onClick={() => {
            setAnswers({});
            setStep(0);
          }}
        >
          Take it again
        </button>
      </div>
    );
  }

  const current = quizQuestions[step];
  const chosen = answers[current.id];
  return (
    <form
      className="quiz-card"
      data-clarity-mask="true"
      onSubmit={(event) => {
        event.preventDefault();
        if (chosen !== undefined) setStep(step + 1);
      }}
    >
      <div className="quiz-bar quiz-progress" aria-hidden="true">
        <span style={{ width: `${(step / total) * 100}%` }} />
      </div>
      <p className="quiz-count">
        Question {step + 1} of {total}
      </p>
      <p className="quiz-topic">{current.topic}</p>
      <h2 id="quiz-question" ref={heading} tabIndex={-1}>
        {current.question}
      </h2>
      <div className="quiz-options" role="radiogroup" aria-labelledby="quiz-question">
        {current.options.map((option, index) => (
          <label key={`${current.id}-${index}`}>
            <input
              type="radio"
              name={current.id}
              checked={chosen === index}
              onChange={() => setAnswers({ ...answers, [current.id]: index })}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      <div className="quiz-steps">
        <button
          className="btn quiz-back"
          type="button"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          Back
        </button>
        <button className="btn btn-primary quiz-next" type="submit" disabled={chosen === undefined}>
          {step === total - 1 ? "See my score" : "Next"}
        </button>
      </div>
    </form>
  );
}
