import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SitePage } from "@/components/SitePage";
import { isBusinessInboxReady, openContactTopics } from "@/lib/site";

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
    />
  );
}
