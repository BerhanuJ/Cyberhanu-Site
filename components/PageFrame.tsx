import { ViewTransition, type ReactNode } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/**
 * Header, page content and footer.
 *
 * Keep these in one element. After a link is followed, Next.js scrolls each of the
 * page's top-level elements into view, footer first, and Safari on iPhone can stop there.
 *
 * Pages fade into each other when a link is followed. The header stays still.
 */
export function PageFrame({ overDark, children }: { overDark?: boolean; children: ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <div>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader overDark={overDark} />
        {children}
        <SiteFooter />
        <ScrollReveal />
      </div>
    </ViewTransition>
  );
}
