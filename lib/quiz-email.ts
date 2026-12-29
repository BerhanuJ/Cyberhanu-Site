import { scoreQuiz, type QuizAnswers } from "@/lib/quiz";
import { contactEmail } from "@/lib/site";

/** The address has to be on a domain that is verified in Resend. */
const sender = "Cyberhanu <quiz@mail.cyberhanu.com>";
const quizUrl = "https://cyberhanu.com/quiz";
const why =
  "You got this email because this address was entered on the Cyberhanu security hygiene quiz. It doesn’t sign you up for anything. If it wasn’t you, you can ignore it.";

/** The results email. Everything in it comes from lib/quiz.ts, never from the visitor's text. */
export function quizResultsEmail(answers: QuizAnswers) {
  const { score, level, areas, fixes } = scoreQuiz(answers);
  const topFixes = fixes.slice(0, 3);

  const text = [
    `Your security hygiene score: ${score}%`,
    `${level.title}. ${level.summary}`,
    ...(topFixes.length > 0
      ? ["Fix these first", ...topFixes.map((fix) => `${fix.habit}: ${fix.tip}`)]
      : []),
    ["Your score by topic", ...areas.map((area) => `${area.topic}: ${area.percent}%`)].join("\n"),
    `Take it again: ${quizUrl}`,
    why,
  ].join("\n\n");

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px 12px;background:#f0f5f7;color:#101820;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.55">
<div style="max-width:560px;margin:0 auto;padding:32px 24px;background:#ffffff;border-radius:16px">
<p style="margin:0;color:#354b60;font-weight:600">Your security hygiene score</p>
<p style="margin:8px 0;color:#0000ff;font-size:72px;font-weight:600;letter-spacing:-3px;line-height:1">${score}%</p>
<h1 style="margin:16px 0 4px;font-size:26px;font-weight:600">${level.title}</h1>
<p style="margin:0;color:#354b60">${level.summary}</p>
${
  topFixes.length > 0
    ? `<h2 style="margin:32px 0 12px;font-size:20px">Fix these first</h2>
${topFixes
  .map(
    (fix) =>
      `<div style="margin:0 0 16px;padding-left:16px;border-left:4px solid #0000ff"><strong>${fix.habit}</strong><br><span style="color:#354b60">${fix.tip}</span></div>`,
  )
  .join("\n")}`
    : ""
}
<h2 style="margin:32px 0 8px;font-size:20px">Your score by topic</h2>
<table style="width:100%;border-collapse:collapse">
${areas
  .map(
    (area) =>
      `<tr><td style="padding:6px 0;border-bottom:1px solid #dae6ed">${area.topic}</td><td style="padding:6px 0;border-bottom:1px solid #dae6ed;text-align:right">${area.percent}%</td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:32px 0 0"><a href="${quizUrl}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#0000ff;color:#ffffff;font-weight:600;text-decoration:none">Take it again</a></p>
</div>
<p style="max-width:512px;margin:20px auto 0;color:#354b60;font-size:13px">${why}</p>
</body>
</html>`;

  return {
    from: sender,
    reply_to: contactEmail,
    subject: `Your security hygiene score: ${score}%`,
    text,
    html,
  };
}
