import Link from "next/link";

/** The strip that ends the blog page and every post. */
export function BlogClosing() {
  return (
    <section className="section blog-closing" aria-labelledby="closing-heading">
      <div className="site-shell blog-closing-layout">
        <div>
          <h2 id="closing-heading">
            Done reading? <span className="title-label">Test yourself.</span>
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
