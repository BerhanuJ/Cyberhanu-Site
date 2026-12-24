"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!email || !email.includes("@")) {
      setStatus("Enter an email address to preview the signup. Nothing will be sent.");
      return;
    }
    setStatus(
      "This signup form is a preview only. It is not connected yet, so nothing was sent.",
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
          placeholder="you@example.com"
          required
        />
        <button className="btn btn-primary" type="submit">
          Preview signup
        </button>
      </div>
      <p className="form-note">
        Signup is not live. This draft will not collect or store an email
        address.
      </p>
      {status ? (
        <p className="form-status" role="status">
          {status}
        </p>
      ) : null}
    </form>
  );
}
