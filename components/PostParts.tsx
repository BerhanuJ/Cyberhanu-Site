import Image from "next/image";
import { topicLabel, type PostSummary, type TopicId } from "@/lib/blog";

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg className="post-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d={back ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

export function Topic({ id }: { id: TopicId }) {
  return (
    <span className="post-topic" data-topic={id}>
      {topicLabel(id)}
    </span>
  );
}

/** Shown on posts that only hold sample text. */
export function SampleTag({ post }: { post: PostSummary }) {
  return post.sample ? <span className="post-sample">Sample</span> : null;
}

/** The title, with its highlighted words on a royal blue label. */
export function PostTitle({ post }: { post: PostSummary }) {
  if (!post.highlight) return post.title;
  const at = post.title.lastIndexOf(post.highlight);
  return (
    <>
      {post.title.slice(0, at)}
      <span className="title-label">{post.highlight}</span>
      {post.title.slice(at + post.highlight.length)}
    </>
  );
}

/** Drawn for posts without a picture: a padlock, a chip and a light bulb. */
const drawings: Record<TopicId, React.ReactNode> = {
  cybersecurity: (
    <>
      <path className="cover-line" d="M128 84V62a32 32 0 0 1 64 0v22" />
      <rect className="cover-block" x="108" y="82" width="104" height="72" rx="6" />
      <path className="cover-mark" d="M160 108v20" />
    </>
  ),
  ai: (
    <>
      <path
        className="cover-line"
        d="M136 48V28m24 20V28m24 20V28M136 152v-20m24 20v-20m24 20v-20M118 66H98m20 24H98m20 24H98m124-48h-20m20 24h-20m20 24h-20"
      />
      <rect className="cover-block" x="116" y="46" width="88" height="88" rx="6" />
      <path className="cover-mark" d="M142 106l18-34 18 34m-30-10h24" />
    </>
  ),
  tips: (
    <>
      <path className="cover-line" d="M160 14v-6M104 34l-8-8M216 34l8-8M88 84h-10M242 84h-10" />
      <path className="cover-block" d="M160 30a46 46 0 0 0-26 84c6 5 8 10 8 18h36c0-8 2-13 8-18a46 46 0 0 0-26-84z" />
      <path className="cover-mark" d="M146 78l10 10 20-22M146 150h28" />
    </>
  ),
};

type CoverProps = {
  post: PostSummary;
  sizes: string;
  /** Only where the picture isn't next to the post's own title and summary. */
  describe?: boolean;
  priority?: boolean;
};

/** The post's picture, always 16 by 9. */
export function PostCover({ post, sizes, describe = false, priority = false }: CoverProps) {
  return (
    <span className="post-cover" data-topic={post.topic}>
      {post.image ? (
        <Image
          src={post.image}
          alt={describe ? (post.imageAlt ?? "") : ""}
          fill
          sizes={sizes}
          preload={priority}
        />
      ) : (
        <svg viewBox="0 0 320 180" aria-hidden="true">
          {drawings[post.topic]}
        </svg>
      )}
    </span>
  );
}
