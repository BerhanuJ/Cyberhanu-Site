import type { scoreQuiz } from "@/lib/quiz";

/** One bar per quiz topic. The results and Home's example share it, so they always match. */
export function QuizAreas({ areas }: { areas: ReturnType<typeof scoreQuiz>["areas"] }) {
  return (
    <ul className="quiz-areas">
      {areas.map((area) => (
        <li key={area.topic}>
          <span>{area.topic}</span>
          <span className="quiz-bar" aria-hidden="true">
            <span style={{ width: `${area.percent}%` }} />
          </span>
          <span>{area.percent}%</span>
        </li>
      ))}
    </ul>
  );
}
