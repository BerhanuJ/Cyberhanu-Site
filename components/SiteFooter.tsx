import Link from "next/link";
import { ConsentReset } from "@/components/ConsentReset";
import { contactEmail, navLinks, socialLinks } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div>
          <p className="footer-brand">Cyberhanu</p>
          <p>Cybersecurity, AI and emerging technologies, told as stories.</p>
          <p>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            {[...navLinks, { href: "/#brew", label: "The Cyber Brew" }].map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Follow</h2>
          <ul>
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="site-shell footer-base">
        <p>© 2026 Cyberhanu. Made in Frisco, TX.</p>
        <p className="footer-legal">
          <Link href="/privacy">Privacy</Link>
          <ConsentReset />
        </p>
      </div>
    </footer>
  );
}
