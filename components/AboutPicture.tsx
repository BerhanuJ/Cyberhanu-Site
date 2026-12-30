import Image from "next/image";
import type { AboutPhoto } from "@/lib/about";

/** A picture from lib/about.ts, or a marked space in its shape until BJ adds one. */
export function AboutPicture({ photo }: { photo: AboutPhoto }) {
  if (photo.src) {
    return (
      <Image
        className="about-picture"
        data-shape={photo.shape}
        src={photo.src}
        alt={photo.alt}
        sizes="(max-width: 700px) 90vw, 32rem"
        placeholder="blur"
      />
    );
  }

  return (
    <div className="about-picture about-picture-empty" data-shape={photo.shape}>
      <svg viewBox="0 0 48 40" width="48" height="40" aria-hidden="true">
        <rect x="2" y="2" width="44" height="36" rx="3" />
        <circle cx="15" cy="14" r="4" />
        <path d="m4 34 13-12 8 7 8-9 12 12" />
      </svg>
      <span className="placeholder-tag">Picture placeholder</span>
      <p>{photo.idea}</p>
    </div>
  );
}
