import type { StaticImageData } from "next/image";

export type AboutPhoto = {
  /** What would suit this spot. Shown until there is a picture. */
  idea: string;
  shape: "portrait" | "landscape";
  /** Describes the picture for people who can't see it. */
  alt: string;
  /** Import the file from public/media and set it here. The placeholder then disappears. */
  src?: StaticImageData;
};

/** The About page's pictures besides the headshot. */
export const aboutPhotos = {
  who: { idea: "You at your desk, or filming", shape: "portrait", alt: "" },
  then: { idea: "An early photo, from before Cyberhanu", shape: "landscape", alt: "" },
  now: { idea: "You today, at work or on set", shape: "landscape", alt: "" },
  closing: { idea: "A relaxed photo of you", shape: "portrait", alt: "" },
} satisfies Record<string, AboutPhoto>;

/** Drafted from BJ's bio and what the site already says. BJ hasn't reviewed the wording. */
export const questions: {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}[] = [
  {
    question: "Who is BJ?",
    answer: "BJ is Berhanu Jacob, a cybersecurity professional and YouTuber who grew up in Sacramento.",
  },
  {
    question: "What is Cyberhanu?",
    answer:
      "It’s where BJ makes short and long-form videos that explain what’s happening in cybersecurity and AI.",
    link: { href: "/watch", label: "Watch" },
  },
  {
    question: "Do I need a technical background?",
    answer:
      "No. The videos use motion graphics and cinematic videography to make technical concepts click for non-technical audiences.",
  },
  {
    question: "What did BJ study?",
    answer: "BJ holds a BS in Health Science from Sacramento State, and now works in cybersecurity.",
  },
  {
    question: "What is The CyberBrew?",
    answer:
      "BJ’s newsletter, with personal tips and tricks, best practices, and the cybersecurity news and advancements worth knowing.",
    link: { href: "/newsletter", label: "See the newsletter" },
  },
  {
    question: "How do I check my own security?",
    answer: "Take the Security Hygiene Quiz. You’ll get a score from 0 to 100%, with the fixes to make first.",
    link: { href: "/quiz", label: "Take the quiz" },
  },
  {
    question: "How can I work with BJ?",
    answer: "Send a message through the contact page for sponsorships, partnerships and general questions.",
    link: { href: "/contact", label: "Contact BJ" },
  },
];
