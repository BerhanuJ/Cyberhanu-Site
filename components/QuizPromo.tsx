import Link from "next/link";
import { QuizAreas } from "@/components/QuizAreas";
import { exampleResults } from "@/lib/quiz";
import { quiz } from "@/lib/site";

/** Home's quiz section: the invitation on the left, example results on the right. */
export function QuizPromo() {
  return (
    <section className="quiz-promo" id="quiz" aria-labelledby="quiz-heading">
      <div className="site-shell quiz-promo-layout">
        <div>
          <h2 id="quiz-heading">
            Get your <span className="title-label">security hygiene score</span>
          </h2>
          <p className="quiz-promo-question">{quiz.question}</p>
          <p>
            Ten quick questions cover your passwords, accounts, devices, backups and how you handle
            scams. You’ll get a score from 0 to 100%, a breakdown by topic and the fixes to make
            first.
          </p>
          <Link className="btn btn-primary" href="/quiz">
            Take the quiz
          </Link>
        </div>
        <figure className="quiz-example" data-reveal>
          <div className="quiz-example-score">
            <p>Example score</p>
            <p>{exampleResults.score}%</p>
          </div>
          <div className="quiz-example-areas">
            <h3>Your score by topic</h3>
            <QuizAreas areas={exampleResults.areas} />
            <figcaption>These are example scores. Yours come from your answers.</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
