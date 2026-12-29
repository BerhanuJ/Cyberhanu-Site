import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowGlow } from "@/components/ArrowGlow";
import { PageFrame } from "@/components/PageFrame";

type Props = {
  title: ReactNode;
  /** A short line above the title. */
  eyebrow?: string;
  /** The page this one is nested under, linked above the title. */
  parent?: { href: string; label: string };
  intro: ReactNode;
  /** Shown in the opening section, under the intro. */
  action?: ReactNode;
  /** A light card beside the title, or under it on small screens. */
  aside?: ReactNode;
  /** Without any, the blue opening section runs straight into the footer. */
  children?: ReactNode;
};

/** Frame for the inner pages: header, a blue opening section, the content and the footer. */
export function SitePage({ title, eyebrow, parent, intro, action, aside, children }: Props) {
  return (
    <PageFrame overDark>
      <main id="main">
        <section className={children ? "page-hero glow" : "page-hero glow glow-settle"} aria-labelledby="page-heading">
          <ArrowGlow settle={!children} />
          {/* The header turns solid once the text has passed, before the bright part. */}
          <div className={aside ? "site-shell page-split" : "site-shell"} data-under-header>
            <div>
              {parent ? (
                <Link className="page-parent" href={parent.href}>
                  {parent.label}
                </Link>
              ) : null}
              {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
              <h1 id="page-heading">{title}</h1>
              <p className="page-intro">{intro}</p>
              {action}
            </div>
            {aside ? <div className="hero-card">{aside}</div> : null}
          </div>
        </section>
        {children}
      </main>
    </PageFrame>
  );
}
