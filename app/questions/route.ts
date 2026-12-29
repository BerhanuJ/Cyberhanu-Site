import { isFromThisSite, isOverLimit, readEmail, sendEmail, visitorKey } from "@/lib/resend";
import { canSendQuestions, questionMaxLength, questionsEmail } from "@/lib/site";

/** The address has to be on a domain that is verified in Resend. */
const sender = "Cyberhanu website <questions@mail.cyberhanu.com>";

function reply(status: number, error?: "question" | "email" | "limit" | "failed") {
  return Response.json(error ? { error } : { sent: true }, { status });
}

/** Emails BJ one visitor's question from the home page. The site keeps no copy. */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !canSendQuestions()) return reply(503, "failed");
  if (!isFromThisSite(request)) return reply(403, "failed");

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question || question.length > questionMaxLength) return reply(400, "question");
  const email = body?.email ? readEmail(body.email) : undefined;
  if (email === null) return reply(400, "email");

  if (isOverLimit(`question from ${visitorKey(request)}`, 5)) return reply(429, "limit");

  // Plain text only, so nothing a visitor types can act as a web page in the inbox.
  const result = await sendEmail(
    key,
    {
      from: sender,
      to: [questionsEmail],
      subject: "New cybersecurity question",
      text: `${question}\n\n--\nAsked on the Cyberhanu home page.\n${
        email
          ? `Reply to this email to answer ${email}. The site didn’t check that the address is theirs.`
          : "No email address was left, so there’s no one to reply to."
      }`,
      ...(email ? { reply_to: email } : {}),
    },
    "Question email",
  );
  if (result === "sent") return reply(200);
  return reply(result === "limit" ? 429 : 502, result);
}
