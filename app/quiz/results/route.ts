import { createHash } from "node:crypto";
import { quizQuestions, type QuizAnswers } from "@/lib/quiz";
import { quizResultsEmail } from "@/lib/quiz-email";

const hour = 60 * 60 * 1000;
const recent = new Map<string, number[]>();

/**
 * Counts in this server's memory only, so it slows down repeats but isn't a hard limit.
 * Add a Vercel Firewall rate limit on this path before the site is public.
 */
function isOverLimit(key: string, limit: number) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(key) ?? []).filter((time) => now - time < hour);
  if (times.length >= limit) return true;
  recent.set(key, [...times, now]);
  return false;
}

/** The chosen options, or null unless every question has a real one. */
function readAnswers(value: unknown): QuizAnswers | null {
  if (typeof value !== "object" || value === null) return null;
  const given = value as Record<string, unknown>;
  const answers: QuizAnswers = {};
  for (const item of quizQuestions) {
    const choice = given[item.id];
    if (typeof choice !== "number" || !item.options[choice]) return null;
    answers[item.id] = choice;
  }
  return answers;
}

function readEmail(value: unknown) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@<>,;:"()[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(email)
    ? email
    : null;
}

function reply(status: number, error?: "email" | "limit" | "failed") {
  return Response.json(error ? { error } : { sent: true }, { status });
}

/** Emails one visitor their quiz results. Keeps neither the address nor the answers. */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503, "failed");

  // Only this site's own pages may send.
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) {
    return reply(403, "failed");
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const answers = readAnswers(body?.answers);
  if (!answers) return reply(400, "failed");
  const email = readEmail(body?.email);
  if (!email) return reply(400, "email");

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isOverLimit(`from ${visitor}`, 5) || isOverLimit(`to ${email}`, 3)) {
    return reply(429, "limit");
  }

  const payload = { ...quizResultsEmail(answers), to: [email] };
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
    if (response.ok) return reply(200);
    const problem = (await response.json().catch(() => null)) as { name?: string } | null;
    // Resend's error name only: never log the address or the answers.
    console.error("Quiz email failed", response.status, problem?.name);
    return problem?.name?.endsWith("quota_exceeded") ? reply(429, "limit") : reply(502, "failed");
  } catch (error) {
    console.error("Quiz email failed", error instanceof Error ? error.name : "unknown");
    return reply(502, "failed");
  }
}
