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

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/watch", label: "Watch" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const newsletterLink = { href: "/newsletter", label: "Join Newsletter" } as const;
