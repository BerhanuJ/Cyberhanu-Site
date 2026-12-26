import Link from "next/link";
import { ConsentReset } from "@/components/ConsentReset";
import { SocialIcon } from "@/components/SocialIcon";
import { contactWays, navLinks, newsletterLink, socialLinks } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div>
          <p className="footer-brand">Cyberhanu</p>
          <p>Cybersecurity, AI and emerging technologies, told as stories.</p>
          <ul className="footer-social">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                  <SocialIcon network={link.label} />
                </a>
              </li>
            ))}
          </ul>
          <ul className="footer-emails">
            {contactWays.map((way) => (
              <li key={way.email}>
                <span className="footer-email-label">{way.label}</span>
                <a className="footer-email" href={`mailto:${way.email}`}>
                  {way.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul className="footer-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>The Cyber Brew</h2>
          <p>The story behind the cybersecurity headlines, in your inbox.</p>
          <Link className="btn btn-warm footer-join" href={newsletterLink.href}>
            Join
          </Link>
        </div>
      </div>
      <div className="site-shell footer-base">
        <p>© 2026 Cyberhanu</p>
        <p className="footer-legal">
          <Link href="/privacy">Privacy</Link>
          <ConsentReset />
        </p>
      </div>
    </footer>
  );
}
