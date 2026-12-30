import type { Metadata } from "next";
import Link from "next/link";
import { AboutPicture } from "@/components/AboutPicture";
import { ArrowGlow } from "@/components/ArrowGlow";
import { PageFrame } from "@/components/PageFrame";
import { Placeholder } from "@/components/Placeholder";
import { hasPlaceholders, homeLab, projects, type ProjectText } from "@/lib/projects";
import "../about/about.css";
import "./projects.css";

export const metadata: Metadata = {
  title: "Projects | Cyberhanu",
  description: "BJ’s home lab and the other personal projects in progress.",
  // Kept out of search engines while there are placeholders.
  robots: hasPlaceholders ? { index: false } : undefined,
};

function Words({ text, isPlaceholder }: ProjectText) {
  return isPlaceholder ? (
    <Placeholder>
      <p>{text}</p>
    </Placeholder>
  ) : (
    <p>{text}</p>
  );
}

export default function Projects() {
  return (
    <PageFrame>
      <main className="about-page" id="main">
        <section className="page-hero glow glow-settle" aria-labelledby="page-heading">
          <ArrowGlow settle />
          <div className="site-shell">
            <h1 id="page-heading">
              My <span className="title-label">projects</span>
            </h1>
            <p className="page-intro">
              My home lab, and the other personal projects I&apos;m working on
              right now.
            </p>
          </div>
        </section>

        <section className="about-section" aria-labelledby="lab-heading">
          <div className="site-shell">
            <div className="about-box lab-box" data-reveal>
              <div className="about-tilt">
                <AboutPicture photo={homeLab.photo} />
              </div>
              <div className="lab-summary">
                <h2 id="lab-heading">
                  My <span className="title-label">home lab</span>
                </h2>
                <Words {...homeLab.summary} />
              </div>
              <ul className="lab-details">
                {homeLab.details.map((detail) => (
                  <li key={detail.title}>
                    <h3>{detail.title}</h3>
                    <Words text={detail.text} isPlaceholder={detail.isPlaceholder} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="about-section about-light" aria-labelledby="projects-heading">
          <div className="site-shell">
            <div className="about-head" data-reveal>
              <h2 id="projects-heading">
                Also in <span className="title-label">progress</span>
              </h2>
            </div>
            <ul className="about-why project-grid">
              {projects.map((project) => (
                <li key={project.name} data-reveal>
                  <AboutPicture photo={project.photo} />
                  {project.isPlaceholder ? (
                    <p className="placeholder-tag">Placeholder</p>
                  ) : null}
                  <h3>{project.name}</h3>
                  <p className="project-status">{project.status}</p>
                  <p>{project.summary}</p>
                  {project.link ? <Link href={project.link.href}>{project.link.label}</Link> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-closing" aria-labelledby="story-heading">
          <div className="site-shell project-closing">
            <div>
              <h2 id="story-heading">
                New here? Start with <span className="title-label">my story</span>
              </h2>
              <p>Who I am, and how Cyberhanu started.</p>
            </div>
            <Link className="btn btn-primary" href="/about">
              Read My Story
            </Link>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
