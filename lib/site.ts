import { youtubeUrl } from "@/lib/youtube";

export const contactEmail = "hello@cyberhanu.com";
export const businessEmail = "business@cyberhanu.com";

/** The contact form's dropdown. Each topic's messages go to its own inbox. */
export const contactTopics = [
  { id: "general", label: "General Questions", email: contactEmail },
  { id: "sponsorship", label: "Sponsorship & Partnership", email: businessEmail },
] as const;

export type ContactTopicId = (typeof contactTopics)[number]["id"];

export const contactLimits = { name: 100, message: 3000 } as const;

export type SocialNetwork = "Instagram" | "YouTube" | "Threads";

export const socialLinks: { label: SocialNetwork; href: string }[] = [
  { label: "Instagram", href: "https://www.instagram.com/cyberhanu/" },
  { label: "YouTube", href: youtubeUrl },
  { label: "Threads", href: "https://www.threads.com/@cyberhanu" },
];

/** The top bar leaves Home out: the name "Cyberhanu" links there. */
export const homeLink = { href: "/#home", label: "Home" } as const;

export type NavLink = {
  href: string;
  label: string;
  /** Pages nested under this one in the menus. */
  children?: { href: string; label: string }[];
};

/**
 * The page with BJ's recommendations. To rename it, change `label` here and the headline in
 * app/top-picks/page.tsx. The address is the name of that folder.
 */
export const topPicks = {
  href: "/top-picks",
  label: "Top Picks",
  description: "The tools, apps and places to learn that BJ trusts for staying safe online.",
} as const;

export const resourcesLink: NavLink = {
  href: "/resources",
  label: "Resources",
  children: [
    { href: "/blog", label: "Blog" },
    { href: "/newsletter", label: "Newsletter" },
    { href: "/quiz", label: "Security Hygiene Quiz" },
    { href: topPicks.href, label: topPicks.label },
  ],
};

/** "About" opens My Story, the first page nested under it. */
export const aboutLink: NavLink = {
  href: "/about",
  label: "About",
  children: [
    { href: "/about", label: "My Story" },
    { href: "/projects", label: "Projects" },
  ],
};

export const navLinks: NavLink[] = [
  homeLink,
  aboutLink,
  { href: "/watch", label: "Watch" },
  resourcesLink,
  { href: "/contact", label: "Contact" },
];

export const newsletter = {
  name: "The CyberBrew",
  description:
    "BJ’s personal tips and tricks, best practices, and the cybersecurity news and advancements worth knowing.",
} as const;

export const quiz = {
  question: "How good is your security hygiene?",
  description: "Answer 10 quick questions and get a score from 0 to 100%, with the fixes to make first.",
} as const;

/** Emailed results need a Resend key. Set RESEND_API_KEY in Vercel, then redeploy. */
export const canEmailResults = () => Boolean(process.env.RESEND_API_KEY);

/** Where questions from the home page's form go. */
export const questionsEmail = "questions@cyberhanu.com";
export const questionMaxLength = 1000;

/**
 * The question form also needs a working questions@ inbox. Once it receives mail, set
 * QUESTIONS_INBOX_READY to "yes" in Vercel next to RESEND_API_KEY, then redeploy.
 */
export const canSendQuestions = () =>
  Boolean(process.env.RESEND_API_KEY) && process.env.QUESTIONS_INBOX_READY === "yes";

/**
 * Once business@ receives mail, set BUSINESS_INBOX_READY to "yes" in Vercel, then redeploy.
 * Until then, sponsorship messages can't be sent by the form.
 */
export const isBusinessInboxReady = () => process.env.BUSINESS_INBOX_READY === "yes";

/** The contact form's topics that can send. All of them need RESEND_API_KEY. */
export const openContactTopics = (): ContactTopicId[] =>
  process.env.RESEND_API_KEY
    ? contactTopics
        .filter((topic) => topic.email !== businessEmail || isBusinessInboxReady())
        .map((topic) => topic.id)
    : [];

export const newsletterLink = { href: "/newsletter", label: "Join Newsletter" } as const;

export const legalLinks: NavLink[] = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
];
