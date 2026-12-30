import type { Metadata } from "next";
import { ArrowGlow } from "@/components/ArrowGlow";
import { CertificateLesson } from "@/components/lesson/CertificateLesson";
import { PageFrame } from "@/components/PageFrame";
import { takeaways } from "@/lib/certificates-lesson";
import "./lesson.css";

export const metadata: Metadata = {
  title: "How website certificates work | Cyberhanu",
  description:
    "Play with a 3D diagram to see how your browser knows a website is real, and what a man-in-the-middle attack looks like.",
  // A test lesson. Remove this once BJ approves it for the live site.
  robots: { index: false },
};

export default function CertificatesLesson() {
  return (
    <PageFrame>
      <main id="main">
        <section className="page-hero glow glow-settle lesson-hero" aria-labelledby="page-heading">
          <ArrowGlow settle />
          <div className="lesson-shell">
            <h1 id="page-heading">
              How website <span className="title-label">certificates</span> work
            </h1>
            <p className="page-intro">
              Play with the diagram to see how you know a website is real, and what happens when someone gets in
              the middle.
            </p>
            <CertificateLesson />

            <div className="lesson-why">
              <h2>
                Why certificates <span className="title-label">matter</span>
              </h2>
              <ul>
                {takeaways.map(({ title, text }) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
              <p className="lesson-limit">
                <b>What it doesn’t tell you:</b> whether the website is honest. Scam sites can get certificates too,
                so always read the address before you type anything in.
              </p>
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
