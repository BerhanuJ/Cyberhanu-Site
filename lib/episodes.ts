export type Episode = {
  title: string;
  /** Link to the episode on a podcast or audio platform. */
  href?: string;
};

/** Placeholders until real episodes are ready. Add href to make a row live. */
export const episodes: Episode[] = Array.from({ length: 3 }, () => ({
  title: "Episode coming soon",
}));
