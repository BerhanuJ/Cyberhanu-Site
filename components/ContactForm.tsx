"use client";

import { type FormEvent, useState } from "react";
import {
  contactEmail,
  contactLimits,
  contactTopics,
  type ContactTopicId,
} from "@/lib/site";

const problems = {
  name: "Enter your name.",
  email: "Enter an email address, like you@example.com.",
  topic: "Choose what your message is about.",
  message: "Type your message first.",
  limit: "Too many messages have been sent for now, so yours didn’t go through.",
  failed: "Your message didn’t send.",
} as const;

type Problem = keyof typeof problems;
type Field = Exclude<Problem, "limit" | "failed">;

const fieldOrder: Field[] = ["name", "email", "topic", "message"];
const isField = (problem: Problem): problem is Field => fieldOrder.includes(problem as Field);

type Props = {
  /** The topics app/contact/send/route.ts can send right now. */
  openTopics: ContactTopicId[];
  /** While business@ gets no mail, the visitor's own email app writes to hello@ for every topic. */
  businessInboxReady: boolean;
};

/**
 * Sends a message to the inbox for the chosen topic. For a topic that can't send yet, it says
 * so and offers the visitor's own email app instead.
 */
export function ContactForm({ openTopics, businessInboxReady }: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<Field | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const read = (name: string) => String(fields.get(name) ?? "").trim();
    const values = {
      name: read("name"),
      email: read("email"),
      topic: read("topic"),
      message: read("message"),
      website: read("website"),
    };
    const topic = contactTopics.find(({ id }) => id === values.topic);

    function show(problem: Problem, text: string = problems[problem]) {
      setStatus(text);
      if (isField(problem)) {
        setInvalid(problem);
        (form.elements.namedItem(problem) as HTMLElement | null)?.focus();
      } else if (topic) {
        const to = businessInboxReady ? topic.email : contactEmail;
        const subject = encodeURIComponent(`${topic.label}: message from ${values.name}`);
        setFallback(`mailto:${to}?subject=${subject}&body=${encodeURIComponent(values.message)}`);
      }
    }

    setFallback(null);
    setInvalid(null);
    const missing = fieldOrder.find((field) =>
      field === "email" ? !/^\S+@\S+\.\S+$/.test(values.email) : !values[field],
    );
    if (missing || !topic) return show(missing ?? "topic");
    if (!openTopics.includes(topic.id)) {
      return show("failed", "This form can’t send yet, so your message was not sent.");
    }

    setSending(true);
    setStatus("Sending your message…");
    let error: string | undefined = "failed";
    try {
      const response = await fetch("/contact/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { sent?: boolean; error?: string };
      error = result.sent ? undefined : (result.error ?? "failed");
    } catch {
      // Keeps the "failed" message.
    }
    if (error) {
      show(error in problems ? (error as Problem) : "failed");
    } else {
      form.reset();
      setStatus("Thanks! Your message was sent.");
    }
    setSending(false);
  }

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    required: true,
    "aria-invalid": invalid === name || undefined,
    "aria-describedby": invalid === name ? "contact-note" : undefined,
  });

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate data-clarity-mask="true">
      <label htmlFor="contact-name">Name</label>
      <input
        {...field("name")}
        type="text"
        autoComplete="name"
        maxLength={contactLimits.name}
        placeholder="Your name"
      />
      <label htmlFor="contact-email">Email</label>
      <input
        {...field("email")}
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="you@example.com"
      />
      <label htmlFor="contact-topic">What’s this about?</label>
      <select {...field("topic")} defaultValue="">
        <option value="" disabled>
          Choose a topic
        </option>
        {contactTopics.map((topic) => (
          <option key={topic.id} value={topic.id}>
            {topic.label}
          </option>
        ))}
      </select>
      <label htmlFor="contact-message">Message</label>
      <textarea {...field("message")} rows={5} maxLength={contactLimits.message} />
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor="contact-website">Leave this empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-primary" type="submit" aria-disabled={sending}>
        Send Message
      </button>
      <p className="form-note" id="contact-note" role="status">
        {status ??
          (openTopics.length > 0
            ? "Your email is only used to reply. It doesn’t sign you up for the newsletter."
            : "This form can’t send yet. It can open your message in your email app instead.")}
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
