"use client";

import { type FormEvent, useState } from "react";

/** Asks where to send the results. Sends nothing until an email service is connected. */
export function QuizResultsForm() {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setStatus(
      email.includes("@")
        ? "Emailed results aren’t ready yet, so nothing was sent and your email was not saved."
        : "Enter an email address, like you@example.com.",
    );
  }

  return (
    <form className="newsletter-form" onSubmit={onSubmit} noValidate>
      <label htmlFor="quiz-email">Email me my results</label>
      <div className="newsletter-row">
        <input
          id="quiz-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          aria-describedby="quiz-email-note"
          required
        />
        <button className="btn btn-warm" type="submit">
          Send my results
        </button>
      </div>
      <p className="form-note" id="quiz-email-note" role="status">
        {status ?? "Emailed results are coming soon. This form doesn’t send or save anything yet."}
      </p>
    </form>
  );
}
