/** Opens the newest YouTube upload. See app/latest-video/route.ts. */
export function WatchLatestButton() {
  return (
    <a className="btn btn-primary" href="/latest-video" target="_blank" rel="noopener noreferrer">
      Watch Latest Video
    </a>
  );
}
