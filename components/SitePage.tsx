import type { ReactNode } from "react";
import { PageFrame } from "@/components/PageFrame";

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
        <section className="page-hero" data-under-header aria-labelledby="page-heading">
          <div className="site-shell">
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
