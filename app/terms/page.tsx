import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service | Cyberhanu",
  description: "The terms for using this site.",
};

/** DRAFT: BJ has to review this, and the notice at the top has to go, before the site opens to the public. */
export default function Terms() {
  return (
    <PageFrame>
      <main id="main" className="section section-white">
        <article className="site-shell prose policy">
          <h1>Terms of Service</h1>
          <p className="policy-draft">
            <strong>Draft.</strong> These terms are still being reviewed and
            aren&apos;t in effect yet.
          </p>

          <h2>Using this site</h2>
          <p>
            You&apos;re welcome to read, watch and share what&apos;s here.
            Please don&apos;t try to break into the site, disrupt it, or use it
            to harm anyone.
          </p>

          <h2>General information, not advice</h2>
          <p>
            Everything on this site is for education and general information.
            It isn&apos;t professional, legal or security advice for your
            situation, and following it can&apos;t guarantee that you or your
            accounts are safe. Security topics are explained to help you
            protect yourself, not to be used against systems you don&apos;t
            have permission to test.
          </p>

          <h2>My content</h2>
          <p>
            Unless I say otherwise, the writing, videos, drawings and design
            here are mine. You can link to them and quote short parts with
            credit. Please ask before you republish or sell any of it.
          </p>

          <h2>Other sites</h2>
          <p>
            Some links lead to sites I don&apos;t run, such as YouTube,
            Instagram and Threads. Their own terms and privacy policies apply
            there.
          </p>

          <h2>No guarantees</h2>
          <p>
            I work to keep this site accurate and running, but it&apos;s
            provided as it is. Things change quickly in cybersecurity, so some
            information may be out of date or contain mistakes.
          </p>

          <h2>Privacy</h2>
          <p>
            The <Link href="/privacy">Privacy Policy</Link> explains what this
            site collects and how to change your choice.
          </p>

          <h2>Changes</h2>
          <p>
            I may update these terms. The date of the latest version will be
            shown on this page.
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
