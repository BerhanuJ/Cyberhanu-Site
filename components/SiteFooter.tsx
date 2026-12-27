import { ConsentReset } from "@/components/ConsentReset";
import { MenuLink } from "@/components/MenuLink";
import { SocialIcon } from "@/components/SocialIcon";
import { contactEmail, homeLink, navLinks, newsletterLink, socialLinks } from "@/lib/site";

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
            Contact Me
          </a>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul className="footer-links">
            {[homeLink, ...navLinks].map((link) => (
              <li key={link.href}>
                <MenuLink href={link.href}>{link.label}</MenuLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>The Cyber Brew</h2>
          <p>The story behind the cybersecurity headlines, in your inbox.</p>
          <MenuLink className="btn btn-warm footer-join" href={newsletterLink.href}>
            {newsletterLink.label}
          </MenuLink>
        </div>
      </div>
      <div className="site-shell footer-base">
        <p>© 2026 Cyberhanu. All rights reserved.</p>
        <p className="footer-legal">
          <MenuLink href="/privacy">Privacy and Safety Notice</MenuLink>
          <ConsentReset />
        </p>
      </div>
    </footer>
  );
}
