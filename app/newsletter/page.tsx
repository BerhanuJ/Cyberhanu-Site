import type { Metadata } from "next";
import { DefinitionPassage } from "@/components/DefinitionPassage";
import { HoverDefinition } from "@/components/HoverDefinition";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SitePage } from "@/components/SitePage";
import { sampleDefinitions } from "@/lib/definitions";
import { newsletter, resourcesLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join the newsletter | Cyberhanu",
  description: `${newsletter.name}: ${newsletter.description}`,
};

export default function Newsletter() {
  return (
    <SitePage
      parent={resourcesLink}
      title={`Get ${newsletter.name} in your inbox`}
      intro={newsletter.description}
      action={<NewsletterForm />}
    >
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
    </SitePage>
  );
}
