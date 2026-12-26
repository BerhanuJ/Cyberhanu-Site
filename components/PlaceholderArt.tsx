export function PortraitPlaceholder() {
  return (
    <figure className="portrait-placeholder">
      <svg viewBox="0 0 320 380" role="img" aria-label="Space reserved for a photo of BJ">
        <rect width="320" height="380" fill="#dedede" />
        <circle cx="160" cy="156" r="58" fill="#8f8f8f" />
        <path d="M40 380c8-98 56-142 120-142s112 44 120 142" fill="#8f8f8f" />
        <path
          d="M24 60V24h36M260 24h36v36M296 320v36h-36M60 356H24v-36"
          fill="none"
          stroke="#404040"
          strokeWidth="3"
        />
      </svg>
      <figcaption>BJ&apos;s photo goes here</figcaption>
    </figure>
  );
}
