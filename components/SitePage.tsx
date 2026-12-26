import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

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
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader overDark />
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
      <SiteFooter />
    </>
  );
}
