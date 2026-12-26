import type { Metadata } from "next";
import { SitePage } from "@/components/SitePage";
import { SocialIcon } from "@/components/SocialIcon";
import { contactEmail, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Cyberhanu",
  description: "Get in touch about speaking, sponsorships, partnerships or a question.",
};

export default function Contact() {
  return (
    <SitePage
      title="Work with me"
      intro="For speaking, sponsorships, partnerships, or a question about something you saw on the channel, send me a note."
    >
      <section className="section section-white" aria-label="Ways to reach me">
        <div className="site-shell contact-ways">
          <div>
            <h2>Email</h2>
            <a className="contact-email" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </div>
          <div>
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
