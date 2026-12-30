import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/SitePage";
import { posts } from "@/lib/posts";
import { resourcesLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog | Cyberhanu",
  description: "Written stories about cybersecurity and AI.",
};

export default function Blog() {
  return (
    <SitePage
      parent={resourcesLink}
      title="Blog"
      intro="Cybersecurity and AI stories in writing. The first posts are on the way."
    >
      <section className="section section-white" aria-labelledby="posts-heading">
        <div className="site-shell">
          <h2 id="posts-heading">Posts</h2>
          <div className="video-grid">
            {posts.map((post, index) => (
              <article className="layer-card" key={index} data-reveal>
                <svg className="format-art post-art" viewBox="0 0 320 180" aria-hidden="true">
                  <path className="art-accent" d="M40 48h150" />
                  <path d="M40 80h240M40 104h240M40 128h160" />
                </svg>
                <div className="layer-card-text">
                  <h3>{post.href ? <Link href={post.href}>{post.title}</Link> : post.title}</h3>
                  {post.summary ? <p>{post.summary}</p> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
