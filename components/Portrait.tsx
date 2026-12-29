import Image from "next/image";
import portrait from "@/public/media/berhanu-jacob.jpg";

export function Portrait() {
  return (
    <figure className="portrait-figure" data-reveal>
      <Image
        className="portrait"
        src={portrait}
        alt="Berhanu Jacob smiling, in a navy suit, white shirt and red tie"
        sizes="(max-width: 420px) 90vw, 24rem"
        placeholder="blur"
      />
      <figcaption>
        <strong>Berhanu Jacob (BJ)</strong>
        Cybersecurity Professional &amp; YouTuber
      </figcaption>
    </figure>
  );
}
