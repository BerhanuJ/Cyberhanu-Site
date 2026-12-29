import { createHash } from "node:crypto";

const hour = 60 * 60 * 1000;
const recent = new Map<string, number[]>();

/**
 * Counts in this server's memory only, so it slows down repeats but isn't a hard limit.
 * Add Vercel Firewall rate limits on /quiz/results, /questions and /contact/send before the site is public.
 */
export function isOverLimit(key: string, limit: number) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(key) ?? []).filter((time) => now - time < hour);
  if (times.length >= limit) return true;
  recent.set(key, [...times, now]);
  return false;
}

export function readEmail(value: unknown) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@<>,;:"()[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(email)
    ? email
    : null;
}

/** Only this site's own pages may send. */
export function isFromThisSite(request: Request) {
  const origin = request.headers.get("origin");
  return Boolean(
    origin && URL.canParse(origin) && new URL(origin).host === request.headers.get("host"),
  );
}

export function visitorKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

type Email = {
  from: string;
  to: string[];
  subject: string;
  text: string;
  html?: string;
  reply_to?: string;
};

/** Sends one email through Resend. `label` names it in the logs. */
export async function sendEmail(
  key: string,
  payload: Email,
  label: string,
): Promise<"sent" | "limit" | "failed"> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // Resend sends the same email to the same person once a day at most.
        "Idempotency-Key": createHash("sha256").update(JSON.stringify(payload)).digest("hex"),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "sent";
    const problem = (await response.json().catch(() => null)) as { name?: string } | null;
    // Resend's error name only: never log addresses or what the visitor wrote.
    console.error(`${label} failed`, response.status, problem?.name);
    return problem?.name?.endsWith("quota_exceeded") ? "limit" : "failed";
  } catch (error) {
    console.error(`${label} failed`, error instanceof Error ? error.name : "unknown");
    return "failed";
  }
}
