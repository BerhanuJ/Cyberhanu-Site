"use client";

import { useState } from "react";
import { navLinks } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <a className="wordmark" href="#home">
          Cyberhanu
        </a>
        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary btn-small" href="#brew">
            The Cyber Brew
          </a>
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
        {[...navLinks, { href: "#brew", label: "The Cyber Brew" }].map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
