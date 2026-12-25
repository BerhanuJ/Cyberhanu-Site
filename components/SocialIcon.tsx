import type { SocialNetwork } from "@/lib/site";

/** Decorative icon; the link around it carries the accessible name. */
export function SocialIcon({ network }: { network: SocialNetwork }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      {shapes[network]}
    </svg>
  );
}

const shapes = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </>
  ),
  LinkedIn: (
    <>
      <circle cx="5.2" cy="5" r="2.1" fill="currentColor" />
      <path
        d="M3.4 9h3.6v11.5H3.4zM9.4 9h3.4v1.6c.6-1.1 1.9-1.9 3.6-1.9 3 0 4.4 1.9 4.4 5.1v6.7h-3.6v-6.1c0-1.7-.6-2.6-1.9-2.6-1.4 0-2.3 1-2.3 2.7v6H9.4z"
        fill="currentColor"
      />
    </>
  ),
  YouTube: (
    <path
      d="M5 4.8h14a3.5 3.5 0 0 1 3.5 3.5v7.4a3.5 3.5 0 0 1-3.5 3.5H5a3.5 3.5 0 0 1-3.5-3.5V8.3A3.5 3.5 0 0 1 5 4.8zm5 4v6.4l5.6-3.2z"
      fill="currentColor"
      fillRule="evenodd"
    />
  ),
};
