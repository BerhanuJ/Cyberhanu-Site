type PortraitProps = {
  label: string;
  caption: string;
};

export function PortraitPlaceholder({ label, caption }: PortraitProps) {
  return (
    <figure className="portrait-placeholder">
      <svg
        className="portrait-art"
        viewBox="0 0 320 380"
        role="img"
        aria-label={label}
      >
        <rect width="320" height="380" fill="#dce8f3" />
        <circle cx="250" cy="70" r="46" fill="#f3e4d8" />
        <circle cx="160" cy="148" r="62" fill="#1f4e79" />
        <path
          d="M58 332c18-78 62-112 102-112s84 34 102 112"
          fill="#1f4e79"
        />
        <rect x="24" y="24" width="272" height="332" fill="none" stroke="#1b2430" strokeWidth="2" />
      </svg>
      <figcaption>
        <strong>Photo placeholder</strong>
        {caption}
      </figcaption>
    </figure>
  );
}

type VideoProps = {
  slot: number;
};

export function VideoPlaceholder({ slot }: VideoProps) {
  return (
    <figure className="video-placeholder">
      <svg
        className="video-art"
        viewBox="0 0 320 180"
        role="img"
        aria-label={`Video placeholder ${slot}`}
      >
        <rect width="320" height="180" fill="#dce8f3" />
        <rect x="18" y="18" width="284" height="144" fill="none" stroke="#1f4e79" strokeWidth="2" />
        <circle cx="160" cy="90" r="28" fill="#1f4e79" />
        <path d="M152 76v28l24-14z" fill="#ffffff" />
      </svg>
      <figcaption>
        <strong>Video placeholder {slot}</strong>
        16:9 thumbnail coming soon
      </figcaption>
    </figure>
  );
}
