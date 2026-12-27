import type { Metadata } from "next";
import { DefinitionPassage } from "@/components/DefinitionPassage";
import { HoverDefinition } from "@/components/HoverDefinition";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SitePage } from "@/components/SitePage";
import { sampleDefinitions } from "@/lib/definitions";
import { resourcesLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join the newsletter | Cyberhanu",
  description: "The Cyber Brew is a cybersecurity newsletter for people who want the story behind the headline.",
};

export default function Newsletter() {
  return (
    <SitePage
      parent={resourcesLink}
      title={<>Get The Cyber&nbsp;Brew in your inbox</>}
      intro="A cybersecurity newsletter for people who want the story behind the headline."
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
