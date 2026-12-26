import { connection } from "next/server";
import { newestVideoUrl, youtubeUrl } from "@/lib/youtube";

/** Sends visitors to the newest upload, or to the channel when there isn't one. */
export async function GET() {
  await connection();
  const latest = await newestVideoUrl();

  return new Response(null, {
    status: 307,
    headers: {
      Location: latest ?? youtubeUrl,
      // Ask YouTube at most every ten minutes, not once per click.
      "Cache-Control": "public, max-age=0, s-maxage=600",
    },
  });
}
