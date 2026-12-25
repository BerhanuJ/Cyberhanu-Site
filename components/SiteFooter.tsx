import Link from "next/link";
import { ConsentReset } from "@/components/ConsentReset";
import { SocialIcon } from "@/components/SocialIcon";
import { contactEmail, navLinks, socialLinks } from "@/lib/site";

const footerLinks = [
  { href: "/#home", label: "Home" },
  ...navLinks,
  { href: "/#brew", label: "The Cyber Brew" },
];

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
          <a className="footer-email" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul className="footer-links">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>The Cyber Brew</h2>
          <p>The story behind the cybersecurity headlines, in your inbox.</p>
          <Link className="btn btn-warm footer-join" href="/#brew">
            Join
          </Link>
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
