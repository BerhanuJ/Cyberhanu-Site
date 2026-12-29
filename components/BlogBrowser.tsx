"use client";

import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowGlow } from "@/components/ArrowGlow";
import { Arrow, PostCover, PostTitle, SampleTag, Topic } from "@/components/PostParts";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  author,
  blogHref,
  findPosts,
  formatDate,
  postsPerPage,
  topicLabel,
  topics,
  type PostSummary,
  type TopicId,
} from "@/lib/blog";

type View = { topic?: TopicId; query: string; page: number };

/** The blog page for the topic, search and page number in the address. */
export function BlogBrowser({ posts }: { posts: PostSummary[] }) {
  const search = useSearchParams();
  const view: View = {
    topic: topics.find((topic) => topic.id === search.get("topic"))?.id,
    query: (search.get("q") ?? "").trim(),
    page: Number(search.get("page")) || 1,
  };
  return (
    <>
      <BlogView posts={posts} view={view} />
      {/* This replaces the first view after the page's own ScrollReveal has run. */}
      <ScrollReveal />
    </>
  );
}

export function BlogView({
  posts,
  view = { query: "", page: 1 },
}: {
  posts: PostSummary[];
  view?: View;
}) {
  const { topic, query } = view;
  const found = findPosts(posts, topic, query);
  const pageCount = Math.max(1, Math.ceil(found.length / postsPerPage));
  const page = Math.min(Math.max(1, Math.floor(view.page)), pageCount);
  const shown = found.slice((page - 1) * postsPerPage, page * postsPerPage);

  // The front page of the blog. Topics, searches and later pages go straight to the list.
  const isFront = !topic && !query && page === 1;
  const featured = isFront ? posts.find((post) => post.featured) : undefined;
  const picks = isFront
    ? posts.filter((post) => post.pick).sort((a, b) => a.pick! - b.pick!).slice(0, 3)
    : [];

  return (
    <>
      <section className="page-hero glow glow-settle blog-hero" aria-labelledby="page-heading">
        <ArrowGlow settle />
        <div className="site-shell">
          <div className="blog-top">
            <h1 id="page-heading">
              Blog<span className="blog-dot">.</span>
            </h1>
            <div>
              <p className="blog-promise">Cybersecurity and AI in writing, minus the jargon.</p>
              <Form className="blog-search" action="/blog" role="search">
                <input
                  // Starts over when the search in the address changes.
                  key={query}
                  type="search"
                  name="q"
                  defaultValue={query}
                  aria-label="Search the blog"
                  placeholder="What do you want to read?"
                />
                <button type="submit" aria-label="Search">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zm5 11.5L21 21" />
                  </svg>
                </button>
              </Form>
            </div>
          </div>
          <nav className="blog-topics" aria-label="Topics">
            <Link
              className="post-topic"
              href={blogHref({ query })}
              scroll={false}
              aria-current={topic ? undefined : "true"}
            >
              All
            </Link>
            {topics.map((item) => (
              <Link
                className="post-topic"
                data-topic={item.id}
                key={item.id}
                href={blogHref({ topic: item.id, query })}
                scroll={false}
                aria-current={topic === item.id ? "true" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {featured ? (
        <section className="section blog-start" aria-labelledby="start-heading">
          <div className="site-shell blog-start-layout">
            <div data-reveal>
              <p className="blog-label">
                Start here <SampleTag post={featured} />
              </p>
              <h2 id="start-heading">
                <PostTitle post={featured} />
              </h2>
              <p className="blog-start-summary">{featured.summary}</p>
              <p className="post-byline">
                <strong>{author}</strong> <span>{topicLabel(featured.topic)}</span>
              </p>
              <Link className="btn btn-primary" href={`/blog/${featured.slug}`}>
                Read the post <Arrow />
              </Link>
            </div>
            <Link className="taped" href={`/blog/${featured.slug}`} tabIndex={-1} aria-hidden="true" data-reveal>
              <PostCover post={featured} sizes="(max-width: 899px) 90vw, 32rem" priority />
            </Link>
          </div>
        </section>
      ) : null}

      {picks.length ? (
        <section className="section blog-picks" aria-labelledby="picks-heading">
          <div className="site-shell">
            <div className="blog-picks-head" data-reveal>
              <h2 id="picks-heading">
                Worth a <span className="title-label">read</span>
              </h2>
              <p>Good ones to start with.</p>
            </div>
            <ol className="pick-list">
              {picks.map((post, index) => (
                <li className="pick" key={post.slug} data-reveal>
                  <span className="pick-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <PostCover post={post} sizes="(max-width: 899px) 75vw, 18rem" />
                  <div className="pick-text">
                    <p className="post-meta">
                      <Topic id={post.topic} /> <SampleTag post={post} />
                    </p>
                    <h3>
                      <Link className="post-link" href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p className="pick-more" aria-hidden="true">
                      Read it <Arrow />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      <section className="section blog-latest" aria-labelledby="latest-heading">
        <div className="site-shell">
          <h2 id="latest-heading">
            {query ? (
              <>
                Results for <span className="keep-case">“{query}”</span>
              </>
            ) : (
              "Latest posts"
            )}
          </h2>
          <p className="blog-count" role="status">
            {isFront ? "" : `${found.length} ${found.length === 1 ? "post" : "posts"}`}
            {topic ? ` in ${topicLabel(topic)}` : ""}
          </p>
          {shown.length ? (
            <ul className="post-list">
              {shown.map((post) => (
                <li className="post-row" key={post.slug} data-reveal>
                  <div className="post-row-meta">
                    <Topic id={post.topic} />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <SampleTag post={post} />
                  </div>
                  <div className="post-row-text">
                    <h3>
                      <Link className="post-link" href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p>{post.summary}</p>
                  </div>
                  <PostCover post={post} sizes="11rem" />
                  <span className="post-go" aria-hidden="true">
                    <Arrow />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="blog-empty">
              Nothing here yet. Try another word, or <Link href="/blog">see all posts</Link>.
            </p>
          )}
          {pageCount > 1 ? (
            <nav className="blog-pages" aria-label="Pages of posts">
              {page > 1 ? (
                <Link href={blogHref({ topic, query, page: page - 1 })}>
                  <Arrow back /> Previous
                </Link>
              ) : null}
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                <Link
                  className="blog-page-number"
                  key={number}
                  href={blogHref({ topic, query, page: number })}
                  aria-label={`Page ${number}`}
                  aria-current={number === page ? "page" : undefined}
                >
                  {number}
                </Link>
              ))}
              {page < pageCount ? (
                <Link href={blogHref({ topic, query, page: page + 1 })}>
                  Next <Arrow />
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
      </section>
    </>
  );
}
