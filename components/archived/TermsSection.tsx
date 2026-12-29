import { DefinitionPassage } from "@/components/DefinitionPassage";
import { HoverDefinition } from "@/components/HoverDefinition";
import { sampleDefinitions } from "@/lib/definitions";

/**
 * Archived: not on the site. To bring it back, render it inside SitePage in
 * app/newsletter/page.tsx.
 */
export function TermsSection() {
  return (
    <section className="section section-white" aria-labelledby="sample-heading">
      <div className="site-shell brew-layout">
        <h2 id="sample-heading">Tough terms, explained as you read</h2>
        <div className="sample-issue" data-reveal>
          <p className="sample-lead">Hover or tap a term.</p>
          <DefinitionPassage>
            <p className="sample-passage">
              A weekly recap might mention{" "}
              <HoverDefinition definition={sampleDefinitions.xss} /> in a
              comment box, or{" "}
              <HoverDefinition definition={sampleDefinitions.domainHijacking} />{" "}
              after someone takes over a registrar account.
            </p>
          </DefinitionPassage>
        </div>
      </div>
    </section>
  );
}
