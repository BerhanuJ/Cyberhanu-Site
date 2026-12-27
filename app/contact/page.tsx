import type { Metadata } from "next";
import { SitePage } from "@/components/SitePage";
import { SocialIcon } from "@/components/SocialIcon";
import { contactWays, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Cyberhanu",
  description: "Get in touch about speaking, sponsorships, partnerships or a question.",
};

export default function Contact() {
  return (
    <SitePage
      title="Work with me"
      intro="Have a question, or a brand that wants to team up? Pick the option that fits and send me a note."
    >
      <section className="section section-white" aria-label="Ways to reach me">
        <div className="site-shell contact-ways">
          {contactWays.map((way) => (
            <div key={way.email} data-reveal>
              <h2>{way.label}</h2>
              <p>{way.detail}</p>
              <a
                className="btn btn-primary section-link"
                href={`mailto:${way.email}`}
                aria-label={`Contact Me: ${way.label}`}
              >
                Contact Me
              </a>
            </div>
          ))}
          <div className="contact-ways-social" data-reveal>
            <h2>Social</h2>
            <ul className="contact-social">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <SocialIcon network={link.label} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
