import { isFromThisSite, isOverLimit, readEmail, sendEmail, visitorKey } from "@/lib/resend";
import { contactLimits, contactTopics, openContactTopics } from "@/lib/site";

/** The address has to be on a domain that is verified in Resend. */
const sender = "Cyberhanu website <contact@mail.cyberhanu.com>";

function reply(status: number, error?: "name" | "email" | "topic" | "message" | "limit" | "failed") {
  return Response.json(error ? { error } : { sent: true }, { status });
}

const readText = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Emails one visitor's message to the inbox for the topic they chose. The site keeps no copy. */
export async function POST(request: Request) {
  if (!isFromThisSite(request)) return reply(403, "failed");

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  // A field people can't see. It says "failed" so a real person whose browser filled it isn't misled.
  if (body?.website) return reply(400, "failed");

  // One line, because it goes in the subject.
  const name = readText(body?.name).replace(/[\s\p{Cc}]+/gu, " ");
  if (!name || name.length > contactLimits.name) return reply(400, "name");
  const email = readEmail(body?.email);
  if (!email) return reply(400, "email");
  const topic = contactTopics.find(({ id }) => id === body?.topic);
  if (!topic) return reply(400, "topic");
  const message = readText(body?.message);
  if (!message || message.length > contactLimits.message) return reply(400, "message");

  const key = process.env.RESEND_API_KEY;
  if (!key || !openContactTopics().includes(topic.id)) return reply(503, "failed");
  if (isOverLimit(`contact from ${visitorKey(request)}`, 5)) return reply(429, "limit");

  // Plain text only, so nothing a visitor types can act as a web page in the inbox.
  const result = await sendEmail(
    key,
    {
      from: sender,
      to: [topic.email],
      subject: `${topic.label}: message from ${name}`,
      text: `${message}\n\n--\nFrom: ${name}\nTopic: ${topic.label}\nSent from the Cyberhanu contact page.\nReply to this email to answer ${email}. The site didn’t check that the address is theirs.`,
      reply_to: email,
    },
    "Contact email",
  );
  if (result === "sent") return reply(200);
  return reply(result === "limit" ? 429 : 502, result);
}
