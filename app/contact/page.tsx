import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SitePage } from "@/components/SitePage";
import { SocialIcon } from "@/components/SocialIcon";
import { isBusinessInboxReady, openContactTopics, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Cyberhanu",
  description: "Send a message with a general question, or about a sponsorship or partnership.",
};

export default function Contact() {
  return (
    <SitePage
      eyebrow="Contact"
      title={
        <>
          Let’s start a <span className="title-label">conversation</span>
        </>
      }
      intro="Have a question, or a brand that wants to team up? Pick a topic, write me a note, and it’ll go to the right inbox."
      action={
        <p className="page-detail">
          <strong>Got a cybersecurity question?</strong>{" "}
          <Link href="/#ask">Ask it on the home page</Link>.
        </p>
      }
      aside={
        <>
          <h2>Send me a message</h2>
          <ContactForm
            openTopics={openContactTopics()}
            businessInboxReady={isBusinessInboxReady()}
          />
        </>
      }
    >
      <section className="section section-white" aria-labelledby="social-heading">
        <div className="site-shell" data-reveal>
          <h2 id="social-heading">Social</h2>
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
      </section>
    </SitePage>
  );
}
