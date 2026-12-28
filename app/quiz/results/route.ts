import { quizQuestions, type QuizAnswers } from "@/lib/quiz";
import { quizResultsEmail } from "@/lib/quiz-email";
import { isFromThisSite, isOverLimit, readEmail, sendEmail, visitorKey } from "@/lib/resend";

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

function reply(status: number, error?: "email" | "limit" | "failed") {
  return Response.json(error ? { error } : { sent: true }, { status });
}

/** Emails one visitor their quiz results. Keeps neither the address nor the answers. */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503, "failed");

  // Only this site's own pages may send.
  if (!isFromThisSite(request)) return reply(403, "failed");

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const answers = readAnswers(body?.answers);
  if (!answers) return reply(400, "failed");
  const email = readEmail(body?.email);
  if (!email) return reply(400, "email");

  if (isOverLimit(`from ${visitorKey(request)}`, 5) || isOverLimit(`to ${email}`, 3)) {
    return reply(429, "limit");
  }

  const result = await sendEmail(key, { ...quizResultsEmail(answers), to: [email] }, "Quiz email");
  if (result === "sent") return reply(200);
  return reply(result === "limit" ? 429 : 502, result);
}
