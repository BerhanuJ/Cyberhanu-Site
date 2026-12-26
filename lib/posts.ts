export type Post = {
  title: string;
  summary?: string;
  href?: string;
};

/** Placeholders until real posts are ready. Add summary and href to make a card live. */
export const posts: Post[] = Array.from({ length: 3 }, () => ({
  title: "Post coming soon",
}));
