export type StoryMoment = {
  /** Short label on the button. */
  tab: string;
  /** Small line above the title, such as a year. */
  when: string;
  title: string;
  body: string;
  /** True until BJ supplies the real words. */
  placeholder?: boolean;
};

/** The "How it started" timeline on the About page. Only state what BJ has confirmed. */
export const storyMoments: StoryMoment[] = [
  {
    tab: "The start",
    when: "Year",
    title: "Where it all began",
    body: "Two or three sentences on growing up, and what you were into before tech.",
    placeholder: true,
  },
  {
    tab: "College",
    when: "Year",
    title: "Sacramento State",
    body: "You earned a BS in Health Science here. Add why you chose it, and what you took from it.",
    placeholder: true,
  },
  {
    tab: "The turn",
    when: "Year",
    title: "Finding cybersecurity",
    body: "The moment, person or problem that pulled you toward cybersecurity.",
    placeholder: true,
  },
  {
    tab: "First job",
    when: "Year",
    title: "Getting into the field",
    body: "How you landed your first security job, and what surprised you about it.",
    placeholder: true,
  },
  {
    tab: "Cyberhanu",
    when: "Year",
    title: "Starting Cyberhanu",
    body: "Why you started making videos, and what the first one was about.",
    placeholder: true,
  },
  {
    tab: "Today",
    when: "Now",
    title: "What comes next",
    body: "What you're working on now, and where you want to take Cyberhanu.",
    placeholder: true,
  },
];
