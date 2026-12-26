import { youtubeUrl } from "@/lib/youtube";

export const contactEmail = "hello@cyberhanu.com";
export const businessEmail = "business@cyberhanu.com";

export type SocialNetwork = "Instagram" | "YouTube" | "Threads";

export const socialLinks: { label: SocialNetwork; href: string }[] = [
  { label: "Instagram", href: "https://www.instagram.com/cyberhanu/" },
  { label: "YouTube", href: youtubeUrl },
  { label: "Threads", href: "https://www.threads.com/@cyberhanu" },
];

export const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/watch", label: "Watch" },
  { href: "/contact", label: "Contact" },
] as const;

export const newsletterLink = { href: "/newsletter", label: "Join Newsletter" } as const;
