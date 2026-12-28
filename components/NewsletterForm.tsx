"use client";

import { type FormEvent, useState } from "react";

export function NewsletterForm({ placeholder = "you@example.com" }: { placeholder?: string }) {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setStatus(
      email.includes("@")
        ? "Signups aren’t open yet, so your email was not saved. Check back soon."
        : "Enter an email address, like you@example.com.",
    );
  }

  return (
    <form className="newsletter-form" onSubmit={onSubmit} noValidate>
      <label htmlFor="brew-email">Email address</label>
      <div className="newsletter-row">
        <input
          id="brew-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={placeholder}
          aria-describedby="brew-note"
          required
        />
        <button className="btn btn-warm" type="submit">
          Sign Up
        </button>
      </div>
      <p className="form-note" id="brew-note" role="status">
        {status ?? "Signups open soon. This form doesn’t save emails yet."}
      </p>
    </form>
  );
}
