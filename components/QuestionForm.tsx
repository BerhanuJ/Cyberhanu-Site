"use client";

import { type FormEvent, useState } from "react";
import { contactEmail, questionMaxLength } from "@/lib/site";

const problems: Record<string, string> = {
  question: "Type your question first.",
  email: "Enter an email address, like you@example.com, or leave it empty.",
  limit: "Too many questions have been sent for now, so yours didn’t go through.",
  failed: "Your question didn’t send.",
};

const emailLink = (question: string) =>
  `mailto:${contactEmail}?subject=${encodeURIComponent("Cybersecurity question")}&body=${encodeURIComponent(question)}`;

/**
 * Sends a question to BJ through app/questions/route.ts. While `canSend` is false, it says
 * that it can't send and offers the visitor's own email app instead.
 */
export function QuestionForm({ canSend }: { canSend: boolean }) {
  const [status, setStatus] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const question = String(fields.get("question") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    setFallback(null);

    if (!question) {
      setStatus(problems.question);
      return;
    }
    if (email && !email.includes("@")) {
      setStatus(problems.email);
      return;
    }
    if (!canSend) {
      setStatus("This form isn’t open yet, so your question was not sent.");
      setFallback(emailLink(question));
      return;
    }

    setSending(true);
    setStatus("Sending your question…");
    let error: string | undefined = "failed";
    try {
      const response = await fetch("/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, email }),
      });
      const result = (await response.json()) as { sent?: boolean; error?: string };
      error = result.sent ? undefined : (result.error ?? "failed");
    } catch {
      // Keeps the "failed" message.
    }
    if (error) {
      setStatus(problems[error] ?? problems.failed);
      if (error !== "question" && error !== "email") setFallback(emailLink(question));
    } else {
      form.reset();
      setStatus("Thanks! Your question was sent.");
    }
    setSending(false);
  }

  return (
    <form className="question-form" onSubmit={onSubmit} noValidate data-clarity-mask="true">
      <label htmlFor="question-text">Your question</label>
      <textarea
        id="question-text"
        name="question"
        rows={5}
        maxLength={questionMaxLength}
        placeholder="Like “Is it safe to use public Wi-Fi?”"
        aria-describedby="question-note"
        required
      />
      <label htmlFor="question-email">
        Email <span>(optional)</span>
      </label>
      <input
        id="question-email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="you@example.com"
        aria-describedby="question-note"
      />
      <button className="btn btn-primary" type="submit" aria-disabled={sending}>
        Ask BJ
      </button>
      <p className="form-note" id="question-note" role="status">
        {status ??
          (canSend
            ? "Add your email if you’d like a reply. It doesn’t sign you up for the newsletter."
            : "This form opens soon. It doesn’t send or save anything yet.")}
        {fallback && (
          <>
            {" "}
            <a href={fallback}>Send it from your email app instead</a>
          </>
        )}
      </p>
    </form>
  );
}
