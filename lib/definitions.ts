export type DefinitionDiagram = "xss" | "domain-hijacking";

export type TermDefinition = {
  id: string;
  term: string;
  plainEnglish: string;
  diagram: DefinitionDiagram;
};

export const sampleDefinitions: Record<"xss" | "domainHijacking", TermDefinition> =
  {
    xss: {
      id: "def-xss",
      term: "cross-site scripting",
      plainEnglish:
        "A website is tricked into sending someone else's code to your browser. If a site shows comments, search text, or other visitor input without treating it as plain text, an attacker can hide a script in that content. When you open the page, the script runs as if the trusted site wrote it. It can then steal a login session or change what you see.",
      diagram: "xss",
    },
    domainHijacking: {
      id: "def-domain-hijacking",
      term: "domain hijacking",
      plainEnglish:
        "Someone takes control of a domain name without the owner's permission. They may break into the registrar account or change DNS settings so the name points somewhere else. Visitors and email can then be sent to the attacker instead of the real site.",
      diagram: "domain-hijacking",
    },
  };
