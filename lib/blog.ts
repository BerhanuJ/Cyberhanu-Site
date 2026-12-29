/** The blog's topics. The dot color for each one is in app/globals.css, under "Blog". */
export const topics = [
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "ai", label: "AI" },
  { id: "tips", label: "Tips & Tricks" },
] as const;

export type TopicId = (typeof topics)[number]["id"];

export type PostSummary = {
  slug: string;
  title: string;
  /** Words from the title to show on a royal blue label. */
  highlight?: string;
  summary: string;
  topic: TopicId;
  /** Year, month and day, such as 2026-12-29. */
  date: string;
  /** A picture in public/, such as /media/posts/my-post.jpg. Without one, a drawing is shown. */
  image?: string;
  imageAlt?: string;
  /** The large "Start here" post. */
  featured: boolean;
  /** 1, 2 or 3 puts the post in "worth a read". */
  pick?: number;
  /** Marked as a sample on the page and hidden from search engines. */
  sample: boolean;
  minutes: number;
};

export const author = "Berhanu Jacob";
export const postsPerPage = 6;

export const topicLabel = (id: TopicId) => topics.find((topic) => topic.id === id)!.label;

export const formatDate = (date: string, month: "short" | "long" = "short") =>
  new Intl.DateTimeFormat("en-US", { year: "numeric", month, day: "numeric", timeZone: "UTC" }).format(
    new Date(date),
  );

/** The address of a view of the blog page. */
export function blogHref({ topic, query, page }: { topic?: string; query?: string; page?: number }) {
  const search = new URLSearchParams();
  if (query) search.set("q", query);
  if (topic) search.set("topic", topic);
  if (page && page > 1) search.set("page", String(page));
  return search.size ? `/blog?${search}` : "/blog";
}

/** Posts in a topic that contain every word of the search. */
export function findPosts(posts: PostSummary[], topic: TopicId | undefined, query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return posts.filter((post) => {
    const text = `${post.title} ${post.summary} ${topicLabel(post.topic)}`.toLowerCase();
    return (!topic || post.topic === topic) && words.every((word) => text.includes(word));
  });
}
