import type { Metadata } from "next";
import { SecurityQuiz } from "@/components/SecurityQuiz";
import { SitePage } from "@/components/SitePage";
import { canEmailResults, quiz, resourcesLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security hygiene quiz | Cyberhanu",
  description: `${quiz.question} ${quiz.description}`,
};

export default function Quiz() {
  const canEmail = canEmailResults();

  return (
    <SitePage parent={resourcesLink} title={quiz.question} intro={quiz.description}>
      <section className="quiz-section" aria-label="Quiz">
        <div className="site-shell">
          <SecurityQuiz canEmail={canEmail} />
          <p className="quiz-note">
            {canEmail
              ? "Your answers stay on this page unless you ask for your results by email."
              : "Your answers stay on this page. They aren’t saved or sent to anyone."}{" "}
            The score is a guide to everyday habits, not a full security check.
          </p>
        </div>
      </section>
    </SitePage>
  );
}
