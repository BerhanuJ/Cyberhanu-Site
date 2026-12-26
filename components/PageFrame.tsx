import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/**
 * Header, page content and footer.
 *
 * Keep these in one element. After a link is followed, Next.js scrolls each of the
 * page's top-level elements into view, footer first, and Safari on iPhone can stop there.
 */
export function PageFrame({ overDark, children }: { overDark?: boolean; children: ReactNode }) {
  return (
    <div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader overDark={overDark} />
      {children}
      <SiteFooter />
    </div>
  );
}
