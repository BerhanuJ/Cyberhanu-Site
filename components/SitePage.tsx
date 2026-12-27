import type { ReactNode } from "react";
import { ArrowGlow } from "@/components/ArrowGlow";
import { PageFrame } from "@/components/PageFrame";
import { blueLook } from "@/lib/look";

type Props = {
  title: ReactNode;
  intro: ReactNode;
  /** Shown in the black opening section, under the intro. */
  action?: ReactNode;
  children?: ReactNode;
};

/** Frame for the inner pages: header, a black opening section, the content and the footer. */
export function SitePage({ title, intro, action, children }: Props) {
  return (
    <PageFrame overDark>
      <main id="main">
        <section
          className={blueLook ? "page-hero glow" : "page-hero"}
          data-under-header={!blueLook || undefined}
          aria-labelledby="page-heading"
        >
          {blueLook ? <ArrowGlow /> : null}
          {/* The header turns solid once the text has passed, before the bright part. */}
          <div className="site-shell" data-under-header={blueLook || undefined}>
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
