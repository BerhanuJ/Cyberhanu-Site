import Link from "next/link";
import { QuizAreas } from "@/components/QuizAreas";
import { exampleResults, quizTopics } from "@/lib/quiz";
import { quiz } from "@/lib/site";

// British English only leaves out the comma before "and", as the rest of the site does.
const topics = new Intl.ListFormat("en-GB").format(
  quizTopics.map((topic) => topic.name.toLowerCase()),
);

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
            Ten quick questions cover {topics}. You’ll get a score from 0 to 100%, a breakdown by topic
            and the fixes to make first.
          </p>
          <Link className="btn btn-primary" href="/quiz">
            Take the quiz
          </Link>
        </div>
        <figure className="quiz-example" data-reveal>
          <div className="quiz-example-score">
            <p>Your score is</p>
            <p>{exampleResults.score}%</p>
          </div>
          <div className="quiz-example-areas">
            <h3>Here’s how it breaks down</h3>
            <QuizAreas areas={exampleResults.areas} />
            <figcaption>These are example scores. Yours come from your answers.</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
