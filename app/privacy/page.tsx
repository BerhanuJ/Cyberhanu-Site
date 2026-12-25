import type { Metadata } from "next";
import { ConsentReset } from "@/components/ConsentReset";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy | Cyberhanu",
  description: "What this site collects, why, and how to change your choice.",
};

export default function Privacy() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="section section-white">
        <article className="site-shell prose policy">
          <h1>Privacy</h1>
          <p>Last updated December 25, 2026.</p>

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
            The Cyber Brew signup isn&apos;t open yet. The form doesn&apos;t send
            or save your email address.
          </p>

          <h2>Questions</h2>
          <p>
            Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
