"use client";

import { type RefObject, useState } from "react";

export type Details = { name: string; email: string };

type Props = {
  heading: RefObject<HTMLHeadingElement | null>;
  details: Details;
  onChange: (details: Details) => void;
  /** False until the site has a Resend key. The fields can then stay empty. */
  canEmail: boolean;
  onBack: () => void;
  onDone: () => void;
};

const problems = {
  name: "Enter your first name.",
  email: "Enter an email address, like you@example.com.",
};

/** The step between the last question and the score. */
export function QuizDetails({ heading, details, onChange, canEmail, onBack, onDone }: Props) {
  const [invalid, setInvalid] = useState<keyof Details | null>(null);

  const field = (name: keyof Details) => ({
    id: `quiz-${name}`,
    name,
    value: details[name],
    required: canEmail,
    "aria-invalid": invalid === name || undefined,
    "aria-describedby": "quiz-details-note",
    onChange: (event: { target: HTMLInputElement }) =>
      onChange({ ...details, [name]: event.target.value }),
  });

  return (
    <form
      className="quiz-card quiz-details"
      data-clarity-mask="true"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const problem = !canEmail
          ? null
          : !details.name.trim()
            ? "name"
            : !/^\S+@\S+\.\S+$/.test(details.email.trim())
              ? "email"
              : null;
        setInvalid(problem);
        if (problem) {
          (event.currentTarget.elements.namedItem(problem) as HTMLElement | null)?.focus();
        } else {
          onDone();
        }
      }}
    >
      <div className="quiz-bar quiz-progress" aria-hidden="true">
        <span style={{ width: "93%" }} />
      </div>
      <p className="quiz-count">Almost done</p>
      <p className="quiz-topic">Your results</p>
      <h2 ref={heading} tabIndex={-1}>
        Your Security Hygiene Score is ready.
      </h2>
      <p className="quiz-lead">
        Enter your name and email to see it, plus free tips from Berhanu to raise it.
      </p>

      <label htmlFor="quiz-name">First name{canEmail ? " *" : ""}</label>
      <input {...field("name")} type="text" autoComplete="given-name" maxLength={60} />
      <label htmlFor="quiz-email">Email{canEmail ? " *" : ""}</label>
      <input {...field("email")} type="email" autoComplete="email" inputMode="email" />
      {/* Nothing reads this field. Before it does, the privacy page has to say what it's for. */}
      <label htmlFor="quiz-phone">Phone (optional)</label>
      <input
        id="quiz-phone"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        aria-describedby="quiz-phone-note"
      />
      <p className="form-note" id="quiz-phone-note">
        Phone numbers aren’t used or saved yet.
      </p>

      <p className="form-note" id="quiz-details-note" role="status">
        {invalid
          ? problems[invalid]
          : canEmail
            ? "You’ll get one email with your score and tips. It doesn’t sign you up for the newsletter."
            : "Emailed results are coming soon, so you can leave these blank and still see your score. Nothing here is sent or saved."}
      </p>
      <div className="quiz-steps">
        <button className="btn quiz-back" type="button" onClick={onBack}>
          Back
        </button>
        <button className="btn btn-primary quiz-next" type="submit">
          Show me my score
        </button>
      </div>
    </form>
  );
}
