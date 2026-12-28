"use client";

import { type FormEvent, useState } from "react";

type Props = {
  /** "strip" is one row with the email only. "card" stacks a first name, the email and a wide button. */
  layout: "strip" | "card";
};

export function NewsletterForm({ layout }: Props) {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setStatus(
      email.includes("@")
        ? "Signups aren’t open yet, so nothing was saved. Check back soon."
        : "Enter an email address, like you@example.com.",
    );
  }

  const card = layout === "card";

  return (
    <form className={`newsletter-form newsletter-${layout}`} onSubmit={onSubmit} noValidate>
      {card ? (
        <div>
          <label htmlFor="brew-name">First name (optional)</label>
          <input id="brew-name" name="firstName" type="text" autoComplete="given-name" />
        </div>
      ) : null}
      <div>
        <label htmlFor="brew-email">Email address</label>
        <input
          id="brew-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={card ? "you@example.com" : "Email address"}
          aria-describedby="brew-note"
          required
        />
      </div>
      <button className="btn btn-primary" type="submit">
        Sign Up
      </button>
      <p className="form-note" id="brew-note" role="status">
        {status ?? "Signups open soon. This form doesn’t save anything yet."}
      </p>
    </form>
  );
}
