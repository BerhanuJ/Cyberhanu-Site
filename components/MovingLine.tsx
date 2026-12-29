/** Enough repeats that one half is wider than a very large screen, so the loop never shows a gap. */
const REPEATS = 14;

/**
 * A strip with one short line that repeats and slides sideways. Pointing at it pauses it, and it
 * stays still for reduced motion. Screen readers get the line once.
 */
export function MovingLine({ text }: { text: string }) {
  return (
    <div className="moving-line">
      <p>
        {Array.from({ length: REPEATS * 2 }, (_, index) => (
          <span key={index} aria-hidden={index > 0 || undefined}>
            {text}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3" />
              <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" />
            </svg>
          </span>
        ))}
      </p>
    </div>
  );
}
