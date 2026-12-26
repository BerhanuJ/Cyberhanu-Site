export type Short = {
  title: string;
  /** Link to the clip on YouTube, Instagram or TikTok. */
  href?: string;
  /** Vertical 9:16 image in /public, such as "/media/shorts/phishing.jpg". */
  thumbnail?: string;
};

/** Placeholders until real clips are ready. Add href and thumbnail to make a card live. */
export const shorts: Short[] = Array.from({ length: 6 }, () => ({
  title: "Short coming soon",
}));
