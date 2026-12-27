import type { ReactNode } from "react";
import { ArrowGlow } from "@/components/ArrowGlow";
import { PageFrame } from "@/components/PageFrame";

type Props = {
  title: ReactNode;
  intro: ReactNode;
  /** Shown in the opening section, under the intro. */
  action?: ReactNode;
  children?: ReactNode;
};

/** Frame for the inner pages: header, a blue opening section, the content and the footer. */
export function SitePage({ title, intro, action, children }: Props) {
  return (
    <PageFrame overDark>
      <main id="main">
        <section className="page-hero glow" aria-labelledby="page-heading">
          <ArrowGlow />
          {/* The header turns solid once the text has passed, before the bright part. */}
          <div className="site-shell" data-under-header>
            <h1 id="page-heading">{title}</h1>
            <p className="page-intro">{intro}</p>
            {action}
          </div>
        </section>
        {children}
      </main>
    </PageFrame>
  );
}
