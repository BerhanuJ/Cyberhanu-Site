import type { DefinitionDiagram as DiagramKind } from "@/lib/definitions";

type Step = {
  title: string;
  detail: string;
};

type Props = {
  kind: DiagramKind;
};

const diagrams: Record<
  DiagramKind,
  { label: string; caption: string; steps: Step[] }
> = {
  xss: {
    label:
      "Diagram: an attacker hides a script in page content, the trusted website sends the page, and the visitor's browser runs the script.",
    caption: "The script runs with the site's trust",
    steps: [
      { title: "Attacker", detail: "hides a script" },
      { title: "Trusted site", detail: "serves the page" },
      { title: "Browser", detail: "runs it" },
    ],
  },
  "domain-hijacking": {
    label:
      "Diagram: an attacker takes over a domain's registrar or DNS settings, so visitors and email go to the attacker instead of the real site.",
    caption: "Visitors and email follow the stolen name",
    steps: [
      { title: "Real owner", detail: "loses control" },
      { title: "Domain / DNS", detail: "is taken over" },
      { title: "Attacker", detail: "gets the traffic" },
    ],
  },
};

export function DefinitionDiagram({ kind }: Props) {
  const diagram = diagrams[kind];

  return (
    <figure className="define-diagram" aria-label={diagram.label}>
      <ol className="flow-diagram">
        {diagram.steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
