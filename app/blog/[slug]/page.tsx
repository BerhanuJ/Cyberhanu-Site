import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { BlogClosing } from "@/components/BlogClosing";
import { PageFrame } from "@/components/PageFrame";
import { Arrow, PostCover, SampleTag, Topic } from "@/components/PostParts";
import { author, blogHref, formatDate } from "@/lib/blog";
import { getPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Cyberhanu`,
    description: post.summary,
    robots: post.sample ? { index: false } : undefined,
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  // Newest posts on the same topic first, then the newest of the rest.
  const others = posts.filter((item) => item.slug !== slug);
  const next = [
    ...others.filter((item) => item.topic === post.topic),
    ...others.filter((item) => item.topic !== post.topic),
  ].slice(0, 3);

  return (
    <PageFrame>
      <main id="main" className="blog">
        <article className="post">
          <header className="post-head">
            <p className="post-meta">
              <Link className="post-back" href="/blog">
                <Arrow back /> All posts
              </Link>
              <Link className="post-topic-link" href={blogHref({ topic: post.topic })}>
                <Topic id={post.topic} />
              </Link>
              <SampleTag post={post} />
            </p>
            <h1>{post.title}</h1>
            <p className="post-summary">{post.summary}</p>
            <p className="post-byline">
              <strong>{author}</strong> <time dateTime={post.date}>{formatDate(post.date, "long")}</time>{" "}
              <span>{post.minutes} min read</span>
            </p>
          </header>
          <div className="taped">
            <PostCover post={post} sizes="(max-width: 767px) 90vw, 44rem" describe priority />
          </div>
          <div className="post-body">
            <Markdown>{post.body}</Markdown>
          </div>
        </article>

        {next.length ? (
          <section className="section blog-more" aria-labelledby="more-heading">
            <div className="site-shell">
              <div className="section-head">
                <h2 id="more-heading">
                  Keep <span className="title-label">reading</span>
                </h2>
                <Link className="post-back" href="/blog">
                  All posts <Arrow />
                </Link>
              </div>
              <ul className="more-list">
                {next.map((item) => (
                  <li className="more-card" key={item.slug} data-reveal>
                    <PostCover post={item} sizes="(max-width: 899px) 90vw, 22rem" />
                    <p className="post-meta">
                      <Topic id={item.topic} />
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                      <SampleTag post={item} />
                    </p>
                    <h3>
                      <Link className="post-link" href={`/blog/${item.slug}`}>
                        {item.title}
                      </Link>
                    </h3>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
        <BlogClosing />
      </main>
    </PageFrame>
  );
}
