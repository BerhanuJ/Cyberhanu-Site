import { EncryptionBoard } from "@/components/archived/EncryptionBoard";

const approach = [
  {
    title: "Start with a story",
    body: "Every video opens on a real scenario, event or question. The definitions can wait.",
  },
  {
    title: "Draw it out",
    body: "Whiteboard breakdowns and motion graphics show how the pieces connect, step by step.",
  },
  {
    title: "Compare it to real life",
    body: "Security layers work like a building's front door, badge desk and locked office.",
  },
];

/**
 * Archived: not on the site. To bring it back, render it in app/about/page.tsx after the
 * story section. The home page had a short version: the heading, "Start with a story, draw
 * it out, then compare it to real life.", a link to /about#approach and the drawing.
 */
export function ApproachSection() {
  return (
    <section className="section" id="approach" aria-labelledby="approach-heading">
      <div className="site-shell approach-layout">
        <div>
          <h2 id="approach-heading">How I break it down</h2>
          <ul className="approach-list">
            {approach.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <EncryptionBoard />
      </div>
    </section>
  );
}
