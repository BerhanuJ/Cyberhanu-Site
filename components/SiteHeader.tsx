"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { MenuLink } from "@/components/MenuLink";
import { navLinks, newsletterLink } from "@/lib/site";

/** The dropdown lists the newsletter as a plain link, with Contact last. */
const menuLinks = [
  ...navLinks.slice(0, -1),
  { href: newsletterLink.href, label: "Newsletter" },
  ...navLinks.slice(-1),
];

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** True once the page's dark opening section no longer sits behind the header. */
function isPastHero() {
  // Next.js keeps recently visited pages hidden in the document, so use the visible one.
  const hero = Array.from(document.querySelectorAll("[data-under-header]")).find(
    (section) => section.getClientRects().length > 0,
  );
  return !hero || hero.getBoundingClientRect().bottom < 90;
}

export function SiteHeader({ overDark = false }: { overDark?: boolean }) {
  const solid = useSyncExternalStore(subscribeToScroll, isPastHero, () => !overDark);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" data-solid={solid}>
      <div className="site-shell header-inner">
        <Link className="wordmark" href="/#home">
          Cyberhanu
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map((link) => (
            <MenuLink
              key={link.href}
              href={link.href}
              aria-current={link.href === pathname ? "page" : undefined}
            >
              {link.label}
            </MenuLink>
          ))}
          <MenuLink className="btn btn-primary btn-small" href={newsletterLink.href}>
            {newsletterLink.label}
          </MenuLink>
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav
        id="mobile-nav"
        className="site-shell nav-mobile"
        aria-label="Primary"
        data-open={open ? "true" : "false"}
      >
        {menuLinks.map((link) => (
          <MenuLink
            key={link.href}
            href={link.href}
            aria-current={link.href === pathname ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </MenuLink>
        ))}
      </nav>
    </header>
  );
}
