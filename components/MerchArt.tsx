type MerchKind =
  | "Webcam covers"
  | "T-shirts"
  | "Stickers"
  | "Water bottles"
  | "Hats";

type Props = {
  kind: MerchKind;
};

export function MerchArt({ kind }: Props) {
  return (
    <svg
      className="merch-art"
      viewBox="0 0 160 120"
      role="img"
      aria-label={`${kind} illustration`}
    >
      {kind === "Webcam covers" ? (
        <>
          <rect x="38" y="28" width="84" height="58" rx="10" fill="none" stroke="#1f4e79" strokeWidth="3" />
          <circle cx="80" cy="57" r="16" fill="none" stroke="#1f4e79" strokeWidth="3" />
          <circle cx="80" cy="57" r="6" fill="#8a4318" />
          <rect x="62" y="86" width="36" height="8" rx="2" fill="#1f4e79" />
        </>
      ) : null}
      {kind === "T-shirts" ? (
        <>
          <path
            d="M48 34h20l12 10 12-10h20l16 18-14 10v40H46V62L32 52z"
            fill="none"
            stroke="#1f4e79"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M68 34c4 10 20 10 24 0" fill="none" stroke="#8a4318" strokeWidth="3" />
        </>
      ) : null}
      {kind === "Stickers" ? (
        <>
          <rect x="34" y="30" width="58" height="58" rx="8" fill="#dce8f3" stroke="#1f4e79" strokeWidth="3" />
          <rect x="68" y="42" width="58" height="58" rx="8" fill="#ffffff" stroke="#1f4e79" strokeWidth="3" />
          <circle cx="97" cy="71" r="12" fill="none" stroke="#8a4318" strokeWidth="3" />
        </>
      ) : null}
      {kind === "Water bottles" ? (
        <>
          <rect x="62" y="18" width="36" height="14" rx="3" fill="none" stroke="#1f4e79" strokeWidth="3" />
          <path
            d="M58 40h44v58c0 8-8 12-22 12s-22-4-22-12z"
            fill="none"
            stroke="#1f4e79"
            strokeWidth="3"
          />
          <path d="M58 62h44" stroke="#8a4318" strokeWidth="3" />
        </>
      ) : null}
      {kind === "Hats" ? (
        <>
          <path
            d="M40 78c8-28 24-42 40-42s32 14 40 42"
            fill="none"
            stroke="#1f4e79"
            strokeWidth="3"
          />
          <path d="M28 80h104c-8 12-28 18-52 18s-44-6-52-18z" fill="none" stroke="#1f4e79" strokeWidth="3" />
          <path d="M80 36v16" stroke="#8a4318" strokeWidth="3" />
        </>
      ) : null}
    </svg>
  );
}
