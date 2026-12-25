"use client";

import Link from "next/link";
import { useState } from "react";
import { LogoMark } from "@/components/LogoMark";
import { navLinks } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link className="wordmark" href="/#home">
          <LogoMark className="wordmark-logo" />
          Cyberhanu
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="btn btn-primary btn-small" href="/#brew">
            The Cyber Brew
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
        {[...navLinks, { href: "/#brew", label: "The Cyber Brew" }].map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
