import type { Metadata } from "next";
import { ArrowGlow } from "@/components/ArrowGlow";
import { PageFrame } from "@/components/PageFrame";
import { SecurityQuiz } from "@/components/SecurityQuiz";
import { quizQuestions } from "@/lib/quiz";
import { canEmailResults, quiz } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security Hygiene Quiz | Cyberhanu",
  description: `${quiz.question} ${quiz.description}`,
};

export default function Quiz() {
  const canEmail = canEmailResults();

  return (
    <PageFrame overDark>
      <main id="main">
        <section className="page-hero glow quiz-hero" aria-labelledby="page-heading">
          <ArrowGlow />
          <div className="site-shell quiz-layout" data-under-header>
            <div className="quiz-intro">
              <p className="eyebrow">Free {quizQuestions.length}-question quiz</p>
              <h1 id="page-heading">
                How good is your <span className="title-label">security hygiene?</span>
              </h1>
              <p className="page-intro">{quiz.description}</p>
            </div>
            <SecurityQuiz canEmail={canEmail} />
          </div>
        </section>
        <section className="quiz-note" aria-label="About this quiz">
          <p className="site-shell">
            {canEmail
              ? "Your answers are only used to work out your score and email it to you. This site doesn’t save them."
              : "Your answers and details stay on this page. They aren’t saved or sent to anyone."}{" "}
            The score is a guide to everyday habits, not a full security check.
          </p>
        </section>
      </main>
    </PageFrame>
  );
}
