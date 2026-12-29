import { youtubeUrl } from "@/lib/youtube";

export const contactEmail = "hello@cyberhanu.com";
export const businessEmail = "business@cyberhanu.com";

export const contactWays = [
  {
    email: contactEmail,
    label: "General questions",
    detail: "Questions, speaking inquiries, or something you saw on the channel.",
  },
  {
    email: businessEmail,
    label: "Brands and partnerships",
    detail: "For brands and companies: sponsorships, partnerships and working together.",
  },
] as const;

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

export const resourcesLink: NavLink = {
  href: "/resources",
  label: "Resources",
  children: [
    { href: "/blog", label: "Blog" },
    { href: "/newsletter", label: "Newsletter" },
    { href: "/quiz", label: "Security Hygiene Quiz" },
  ],
};

export const navLinks: NavLink[] = [
  { href: "/about", label: "About" },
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

export const newsletterLink = { href: "/newsletter", label: "Join Newsletter" } as const;

export const legalLinks: NavLink[] = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
];
