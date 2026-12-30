"use client";

import { usePathname } from "next/navigation";
import { Fragment, useState, type KeyboardEvent } from "react";
import { MenuLink } from "@/components/MenuLink";
import { homeLink, navLinks, newsletterLink, type NavLink } from "@/lib/site";

/** "page" for the open page, "true" for the page it is nested under. */
function currentState(link: NavLink, pathname: string) {
  if (link.children?.some((child) => child.href === pathname)) return "true";
  return link.href === pathname || (link === homeLink && pathname === "/") ? "page" : undefined;
}

/** Closes an open dropdown on Escape. It is open only while it holds the focus or the mouse. */
function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
  if (event.key === "Escape" && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <MenuLink
          className="wordmark"
          href={homeLink.href}
          aria-label="Cyberhanu, home"
          onClick={() => setOpen(false)}
        >
          Cyberhanu
        </MenuLink>
        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map((link) => (
            <div
              className="nav-item"
              key={link.href}
              onKeyDown={link.children ? closeOnEscape : undefined}
            >
              <MenuLink href={link.href} aria-current={currentState(link, pathname)}>
                {link.label}
              </MenuLink>
              {link.children ? (
                <>
                  <svg className="nav-chevron" viewBox="0 0 12 8" aria-hidden="true">
                    <path d="M1.5 1.5L6 6l4.5-4.5" />
                  </svg>
                  <div className="nav-dropdown">
                    <ul>
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <MenuLink href={child.href} aria-current={currentState(child, pathname)}>
                            {child.label}
                          </MenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}
            </div>
          ))}
        </nav>
        <MenuLink className="btn btn-primary btn-small header-join" href={newsletterLink.href}>
          {newsletterLink.label}
        </MenuLink>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
      <nav
        id="mobile-nav"
        className="site-shell nav-mobile"
        aria-label="Primary"
        data-open={open ? "true" : "false"}
      >
        {navLinks.map((link) => (
          <Fragment key={link.href}>
            <MenuLink
              href={link.href}
              aria-current={currentState(link, pathname)}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </MenuLink>
            {link.children?.map((child) => (
              <MenuLink
                className="nav-nested"
                key={child.href}
                href={child.href}
                aria-current={currentState(child, pathname)}
                onClick={() => setOpen(false)}
              >
                {child.label}
              </MenuLink>
            ))}
          </Fragment>
        ))}
      </nav>
    </header>
  );
}
