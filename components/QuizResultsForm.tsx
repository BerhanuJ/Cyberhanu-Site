"use client";

import { type FormEvent, useState } from "react";
import type { QuizAnswers } from "@/lib/quiz";

const problems: Record<string, string> = {
  email: "Enter an email address, like you@example.com.",
  limit: "Too many results have been sent for now. Your score is still here, so try again later.",
  failed: "Your results didn’t send. Your score is still here, so try again in a minute.",
};

type Props = {
  answers: QuizAnswers;
  /** False until the site has a Resend key. The form then says that it can't send. */
  canEmail: boolean;
};

/** Emails the visitor their results through app/quiz/results/route.ts. */
export function QuizResultsForm({ answers, canEmail }: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!email.includes("@")) {
      setStatus(problems.email);
      return;
    }
    if (!canEmail) {
      setStatus("Emailed results aren’t ready yet, so nothing was sent and your email was not saved.");
      return;
    }

    setSending(true);
    setStatus("Sending your results…");
    try {
      const response = await fetch("/quiz/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, answers }),
      });
      const result = (await response.json()) as { sent?: boolean; error?: string };
      setStatus(
        result.sent
          ? `Your results are on the way to ${email}. If you don’t see them, check your spam folder.`
          : (problems[result.error ?? "failed"] ?? problems.failed),
      );
    } catch {
      setStatus(problems.failed);
    }
    setSending(false);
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
        <button className="btn btn-warm" type="submit" aria-disabled={sending}>
          Send my results
        </button>
      </div>
      <p className="form-note" id="quiz-email-note" role="status">
        {status ??
          (canEmail
            ? "One email with your results. It doesn’t sign you up for the newsletter."
            : "Emailed results are coming soon. This form doesn’t send or save anything yet.")}
      </p>
    </form>
  );
}
