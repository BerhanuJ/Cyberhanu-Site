import { topPicks } from "@/lib/site";

/**
 * The topic buttons, in order. A topic without any picks has no button.
 * `line` is what a visitor might say. It shows above the cards of that topic.
 */
export const pickTopics = [
  { id: "phishing", label: "Phishing", line: "I got a weird message" },
  { id: "passwords", label: "Passwords", line: "I reuse the same password" },
  { id: "downloads", label: "Downloads", line: "I’m not sure this file is safe" },
  { id: "social-engineering", label: "Social Engineering", line: "Someone’s calling me for money" },
  { id: "updates", label: "Software Updates", line: "I keep hitting “remind me later”" },
  { id: "ai", label: "AI", line: "I want to use AI safely" },
  { id: "learning", label: "Learning", line: "I want to learn cybersecurity" },
] as const;

export type PickTopicId = (typeof pickTopics)[number]["id"];

export type Pick = {
  title: string;
  topic: PickTopicId;
  /** One or two short sentences: what it does and why it's on the list. */
  description: string;
  /** Who makes it. */
  from: string;
  /** The words on the card's link, and where it goes. Samples have no link. */
  link?: { label: string; href: string };
  /** Also shows under Favorites, first in the list and in royal blue. */
  favorite?: boolean;
  /** BJ is paid when someone uses this link. Shows a note on the card and at the top of the page. */
  partner?: boolean;
};

/**
 * Every recommendation on the page, in the order it shows. Only add what BJ has picked.
 * The entries without a link are samples that show the layout. Replace them before launch.
 */
export const picks: Pick[] = [
  {
    title: "Password manager",
    topic: "passwords",
    description: "The one you use, and the reason you trust it with everything.",
    from: "Company name",
    favorite: true,
  },
  {
    title: "Two-step codes",
    topic: "passwords",
    description: "The app or key you use for the second step when you sign in.",
    from: "Company name",
    favorite: true,
  },
  {
    title: "Link checker",
    topic: "phishing",
    description: "Where you check a link before you open it.",
    from: "Company name",
    favorite: true,
  },
  {
    title: "First course",
    topic: "learning",
    description: "The course you’d send a friend who is starting from zero.",
    from: "School or teacher",
    favorite: true,
  },
  {
    title: "Leak alerts",
    topic: "phishing",
    description: "How you find out that your email was in a data breach.",
    from: "Company name",
  },
  {
    title: "File scanner",
    topic: "downloads",
    description: "What you run a download through before you open it.",
    from: "Company name",
  },
  {
    title: "Scam call blocker",
    topic: "social-engineering",
    description: "What keeps scam calls and texts off your phone.",
    from: "Company name",
  },
  {
    title: "Update helper",
    topic: "updates",
    description: "What you use to keep every app and device up to date.",
    from: "Company name",
  },
  {
    title: "AI assistant",
    topic: "ai",
    description: "The one you use, and what you never paste into it.",
    from: "Company name",
  },
  {
    title: "AI news",
    topic: "ai",
    description: "Where you go to find out what changed this week.",
    from: "Site or writer",
  },
  {
    title: "Podcast",
    topic: "learning",
    description: "The show you’d tell anyone to start with.",
    from: "Show name",
  },
  {
    title: "Practice lab",
    topic: "learning",
    description: "Where to try real security skills without breaking anything.",
    from: "Company name",
  },
];

export const picksHref = (view?: string) => (view ? `${topPicks.href}?topic=${view}` : topPicks.href);
