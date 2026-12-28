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
    heading.current?.closest(".quiz-card")?.scrollIntoView({ block: "start" });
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
  return (
    <div className="quiz-card" data-clarity-mask="true">
      <p className="quiz-count">
        Question {step + 1} of {total}
      </p>
      <div className="quiz-bar" aria-hidden="true">
        <span style={{ width: `${(step / total) * 100}%` }} />
      </div>
      <h2 ref={heading} tabIndex={-1}>
        {current.question}
      </h2>
      <ul className="quiz-options">
        {current.options.map((option, index) => (
          <li key={option.label}>
            <button
              type="button"
              aria-pressed={answers[current.id] === index}
              onClick={() => {
                setAnswers({ ...answers, [current.id]: index });
                setStep(step + 1);
              }}
            >
              {option.label}
            </button>
          </li>
        ))}
      </ul>
      {step > 0 ? (
        <button className="link-button" type="button" onClick={() => setStep(step - 1)}>
          Previous question
        </button>
      ) : null}
    </div>
  );
}
