import type { Metadata } from "next";
import { SecurityQuiz } from "@/components/SecurityQuiz";
import { SitePage } from "@/components/SitePage";
import { quiz, resourcesLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security hygiene quiz | Cyberhanu",
  description: `${quiz.question} ${quiz.description}`,
};

export default function Quiz() {
  return (
    <SitePage parent={resourcesLink} title={quiz.question} intro={quiz.description}>
      <section className="quiz-section" aria-label="Quiz">
        <div className="site-shell">
          <SecurityQuiz />
          <p className="quiz-note">
            Your answers stay on this page. They aren&apos;t saved or sent to anyone. The score is
            a guide to everyday habits, not a full security check.
          </p>
        </div>
      </section>
    </SitePage>
  );
}
