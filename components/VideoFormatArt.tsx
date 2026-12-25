export type VideoFormat = "explainers" | "reactions" | "interviews";

/** Decorative 16:9 art, replaced by real thumbnails once videos are published. */
export function VideoFormatArt({ kind }: { kind: VideoFormat }) {
  return (
    <svg className={`format-art format-${kind}`} viewBox="0 0 320 180" aria-hidden="true">
      {kind === "explainers" ? (
        <>
          <rect x="34" y="62" width="60" height="44" rx="6" />
          <rect x="130" y="30" width="60" height="44" rx="6" />
          <rect x="130" y="106" width="60" height="44" rx="6" />
          <path d="M94 78l36-22M94 92l36 32M190 52l38 24M190 128l38-26" />
          <circle className="art-accent" cx="254" cy="90" r="26" />
          <path className="art-accent" d="M243 91l8 8 15-18" />
        </>
      ) : null}
      {kind === "reactions" ? (
        <>
          <rect x="36" y="32" width="170" height="116" rx="8" />
          <path d="M54 56h92M54 76h132M54 94h132M54 112h76" />
          <path className="art-accent" d="M50 85c40-7 98-6 142 0" />
          <path
            className="art-solid"
            d="M222 62h54c6 0 10 4 10 10v34c0 6-4 10-10 10h-30l-16 15v-15h-8c-6 0-10-4-10-10V72c0-6 4-10 10-10z"
          />
          <path className="art-accent" d="M249 75v18M249 102v1" />
        </>
      ) : null}
      {kind === "interviews" ? (
        <>
          <circle cx="92" cy="68" r="22" />
          <path d="M50 142c4-32 20-46 42-46s38 14 42 46" />
          <circle cx="228" cy="68" r="22" />
          <path d="M186 142c4-32 20-46 42-46s38 14 42 46" />
          <path className="art-accent" d="M149 62c0-15 22-15 22 0v18c0 15-22 15-22 0zM141 80c0 28 38 28 38 0M160 101v26M148 128h24" />
        </>
      ) : null}
    </svg>
  );
}
