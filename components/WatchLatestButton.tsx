/** Opens the newest YouTube upload. See app/latest-video/route.ts. */
export function WatchLatestButton({ className = "btn btn-primary" }: { className?: string }) {
  return (
    <a className={className} href="/latest-video" target="_blank" rel="noopener noreferrer">
      Watch Latest Video
    </a>
  );
}
