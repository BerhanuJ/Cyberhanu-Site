export const youtubeUrl = "https://www.youtube.com/@cyberhanu";

const feedUrl =
  "https://www.youtube.com/feeds/videos.xml?channel_id=UCtHEhFaNXOYb4mSnJfqiuJQ";

/** Reads the first (newest) video id in a YouTube channel feed. */
export function newestVideoId(feed: string): string | null {
  return feed.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1] ?? null;
}

export async function newestVideoUrl(): Promise<string | null> {
  try {
    const response = await fetch(feedUrl, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) return null;
    const id = newestVideoId(await response.text());
    return id && `https://www.youtube.com/watch?v=${id}`;
  } catch {
    return null;
  }
}
