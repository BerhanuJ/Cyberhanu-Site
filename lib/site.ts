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

export const newsletterLink = { href: "/newsletter", label: "Join Newsletter" } as const;

export const legalLinks: NavLink[] = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
];
