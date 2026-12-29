import { facts } from "@/lib/facts";

/** One fact per row: the key number highlighted, then the sentence and its source. */
export function FactList() {
  return (
    <ul className="fact-list">
      {facts.map((fact) => (
        <li className="fact" key={fact.key} data-reveal>
          <p className="fact-line">
            <strong className="fact-key">
              <span>{fact.key}</span>
            </strong>{" "}
            <span className="fact-text">{fact.text}</span>
          </p>
          <p className="fact-source">
            Source:{" "}
            <a href={fact.source.href} target="_blank" rel="noopener noreferrer">
              {fact.source.label}
            </a>
          </p>
        </li>
      ))}
    </ul>
  );
}
