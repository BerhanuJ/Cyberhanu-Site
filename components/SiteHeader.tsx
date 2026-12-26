"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { LogoMark } from "@/components/LogoMark";
import { navLinks } from "@/lib/site";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** True once the hero video no longer sits behind the header. */
function isPastHero() {
  const hero = document.getElementById("home");
  return !hero || hero.getBoundingClientRect().bottom < 90;
}

export function SiteHeader({ overVideo = false }: { overVideo?: boolean }) {
  const solid = useSyncExternalStore(subscribeToScroll, isPastHero, () => !overVideo);
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" data-solid={solid}>
      <div className="site-shell header-inner">
        <Link className="wordmark" href="/#home">
          <LogoMark />
          Cyberhanu
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="btn btn-primary btn-small" href="/#brew">
            Join Newsletter
          </Link>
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
        {[...navLinks, { href: "/#brew", label: "Join Newsletter" }].map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
