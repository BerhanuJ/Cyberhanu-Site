import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { topics, type PostSummary } from "@/lib/blog";

/**
 * Blog posts are the Markdown files in content/posts. The file name is the address:
 * content/posts/my-post.md is /blog/my-post. Files starting with "_" are skipped.
 * README.md explains how to add one.
 */
const folder = join(process.cwd(), "content/posts");

export type Post = PostSummary & { body: string };

function readPost(file: string): Post {
  const { data, content } = matter(readFileSync(join(folder, file), "utf8"));
  // Stops the build, so a mistake in a file never reaches the site.
  const fail = (problem: string): never => {
    throw new Error(`content/posts/${file}: ${problem}`);
  };
  const text = (key: string): string | undefined => {
    const value: unknown = data[key];
    if (value === undefined || value === null) return undefined;
    return typeof value === "string" ? value : fail(`"${key}" must be text. Put it in quotes.`);
  };

  const title = text("title") ?? fail('"title" is missing.');
  const topic =
    topics.find((item) => item.id === data.topic) ??
    fail(`"topic" must be one of: ${topics.map((item) => item.id).join(", ")}.`);
  const date =
    data.date instanceof Date && !Number.isNaN(data.date.getTime())
      ? data.date.toISOString().slice(0, 10)
      : fail('"date" must look like 2026-12-29.');
  const highlight = text("highlight");
  if (highlight && !title.includes(highlight)) fail('"highlight" must be words from the title.');
  const image = text("image");
  if (image && !image.startsWith("/")) fail('"image" must start with /, such as /media/posts/photo.jpg.');

  return {
    slug: file.replace(/\.md$/, ""),
    title,
    highlight,
    summary: text("summary") ?? fail('"summary" is missing.'),
    topic: topic.id,
    date,
    image,
    imageAlt: text("imageAlt"),
    featured: data.featured === true,
    pick: typeof data.pick === "number" ? data.pick : undefined,
    sample: data.sample === true,
    minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
    body: content,
  };
}

/** Every post, newest first. */
export function getPosts(): Post[] {
  return readdirSync(folder)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** What lists of posts need, without the full text. */
export function getPostSummaries(): PostSummary[] {
  return getPosts().map((post) => {
    const { body, ...summary } = post;
    void body;
    return summary;
  });
}
