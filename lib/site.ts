export const contactEmail = "bj@cyberhanu.com";

export const socialLinks = [
  { label: "YouTube", href: "https://www.youtube.com/@cyberhanu" },
  { label: "Instagram", href: "https://www.instagram.com/cyberhanu/" },
] as const;

export const youtubeUrl = socialLinks[0].href;

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#videos", label: "Videos" },
  { href: "/#club", label: "Club Cyberhanu" },
  { href: "/#merch", label: "Merch" },
  { href: "/#contact", label: "Contact" },
] as const;
