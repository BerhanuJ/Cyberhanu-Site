import Link from "next/link";

/** The strip to the quiz that ends the blog page, every post and Top Picks. */
export function BlogClosing({ lead = "Done reading?" }: { lead?: string }) {
  return (
    <section className="section blog-closing" aria-labelledby="closing-heading">
      <div className="site-shell blog-closing-layout">
        <div>
          <h2 id="closing-heading">
            {lead} <span className="title-label">Test yourself.</span>
          </h2>
          <p>Take the security hygiene quiz and see how you score.</p>
        </div>
        <div className="blog-closing-actions">
          <Link className="btn btn-primary" href="/quiz">
            Take the quiz
          </Link>
          <Link className="btn btn-outline" href="/watch">
            Watch the videos
          </Link>
        </div>
      </div>
    </section>
  );
}
