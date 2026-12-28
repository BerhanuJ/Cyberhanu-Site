import { ConsentReset } from "@/components/ConsentReset";
import { MenuLink } from "@/components/MenuLink";
import { SocialIcon } from "@/components/SocialIcon";
import {
  contactEmail,
  homeLink,
  legalLinks,
  navLinks,
  newsletterLink,
  resourcesLink,
  socialLinks,
} from "@/lib/site";

const columns = [
  { title: "Explore", links: navLinks.filter((link) => link !== resourcesLink) },
  { title: resourcesLink.label, links: resourcesLink.children ?? [] },
  { title: "Legal", links: legalLinks },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div className="footer-intro">
          <p className="footer-brand">
            <MenuLink href={homeLink.href} aria-label="Cyberhanu, home">
              Cyberhanu
            </MenuLink>
          </p>
          <p>Cybersecurity, AI and emerging technologies, told as stories.</p>
          <div className="footer-actions">
            <MenuLink className="btn btn-warm btn-small" href={newsletterLink.href}>
              {newsletterLink.label}
            </MenuLink>
            <a className="footer-email" href={`mailto:${contactEmail}`}>
              Contact Me
            </a>
          </div>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={`Footer, ${column.title}`}>
            <h2>{column.title}</h2>
            <ul className="footer-links">
              {column.links.map((link) => (
                <li key={link.href}>
                  <MenuLink href={link.href}>{link.label}</MenuLink>
                </li>
              ))}
              {column.links === legalLinks ? (
                <li>
                  <ConsentReset />
                </li>
              ) : null}
            </ul>
          </nav>
        ))}
      </div>
      <div className="site-shell footer-base">
        <p>© 2026 Cyberhanu. All rights reserved.</p>
        <ul className="footer-social">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                <SocialIcon network={link.label} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
