import type { Metadata } from "next";
import { ConsentReset } from "@/components/ConsentReset";
import { PageFrame } from "@/components/PageFrame";
import { canEmailResults, canSendQuestions, contactEmail, openContactTopics } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Cyberhanu",
  description: "What this site collects, why, and how to change your choice.",
};

export default function Privacy() {
  return (
    <PageFrame>
      <main id="main" className="section section-white">
        <article className="site-shell prose policy">
          <h1>Privacy Policy</h1>
          <p>Last updated December 28, 2026.</p>

          <h2>Analytics</h2>
          <p>
            If you accept analytics, this site uses Microsoft Clarity to
            understand how people use it. Clarity captures how you interact with
            the pages, including clicks, scrolling and mouse movement, through
            behavioral metrics, heatmaps and session replay. It uses first- and
            third-party cookies. I use this to improve the site.
          </p>
          <p>
            Microsoft also receives this data. The{" "}
            <a
              href="https://www.microsoft.com/privacy/privacystatement"
              target="_blank"
              rel="noopener noreferrer"
            >
              Microsoft Privacy Statement
            </a>{" "}
            explains how it collects and uses it.
          </p>
          <p>
            Accepting also turns on Google Analytics, loaded through Google Tag
            Manager. Google receives details such as the pages you visit, what
            you click, how far you scroll, your device and browser type, and
            your IP address. It sets cookies. Advertising cookies and ad personalization
            are set to off. Google explains{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              how it uses information from sites that use its services
            </a>
            .
          </p>
          <p>
            If you decline, or don&apos;t answer, neither one loads. Your
            answer is saved in your browser so you aren&apos;t asked on every
            visit.
          </p>
          <p>
            <ConsentReset />
          </p>

          <h2>Newsletter</h2>
          <p>
            The CyberBrew signup isn&apos;t open yet. The form doesn&apos;t send
            or save your name or email address.
          </p>

          <h2>Cybersecurity questions</h2>
          {canSendQuestions() ? (
            <p>
              A question you send from the home page reaches my inbox by email,
              with your email address if you add one. It goes through Resend,
              the service that delivers the email, which keeps a record of
              emails it sends. I may answer your question in a video or post.
              Sending one doesn&apos;t sign you up for the newsletter. Resend
              explains how it handles data in its{" "}
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacy policy
              </a>
              .
            </p>
          ) : (
            <p>
              The question form on the home page isn&apos;t open yet. It
              doesn&apos;t send or save your question or email address.
            </p>
          )}

          <h2>Contact form</h2>
          {openContactTopics().length > 0 ? (
            <p>
              A message you send from the Contact page reaches my inbox by
              email, with your name, email address and the topic you chose. It
              goes through Resend, the service that delivers the email, which
              keeps a record of emails it sends. Sending one doesn&apos;t sign
              you up for the newsletter. Resend explains how it handles data in
              its{" "}
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacy policy
              </a>
              . If the form can&apos;t send your message, it offers to open it
              in your own email app instead.
            </p>
          ) : (
            <p>
              The form on the Contact page isn&apos;t open yet. It doesn&apos;t
              send or save what you type. It can open your message in your own
              email app instead.
            </p>
          )}

          <h2>Security hygiene quiz</h2>
          <p>
            Your answers and score stay in the page while it&apos;s open. This
            site doesn&apos;t save them. If you accept analytics, the quiz text
            is hidden from Microsoft Clarity&apos;s recordings, but Clarity and
            Google can still see that you visited the page and clicked on it.
          </p>
          {canEmailResults() ? (
            <p>
              The quiz asks for your first name and email address before it
              shows your score. Your address and results go to Resend, the
              service that delivers the email. Resend keeps a record of emails
              it sends. Your name stays in the page, and this site doesn&apos;t
              keep your address. Taking the quiz doesn&apos;t sign you up for
              the newsletter. Resend explains how it handles data in its{" "}
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacy policy
              </a>
              .
            </p>
          ) : (
            <p>
              Emailed results aren&apos;t available yet. The name and email
              fields before your score are optional, and what you enter
              isn&apos;t sent or saved.
            </p>
          )}
          <p>
            The quiz also has an optional phone field. It isn&apos;t used yet,
            so a number entered there isn&apos;t sent or saved.
          </p>

          <h2>Questions</h2>
          <p>
            Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </article>
      </main>
    </PageFrame>
  );
}
