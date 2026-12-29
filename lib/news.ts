export type NewsStory = {
  /** The article's own headline. */
  title: string;
  /** What happened, in our own words. */
  summary: string;
  source: string;
  /** The day it was published, as YYYY-MM-DD. */
  date: string;
  topic: "AI" | "Cybersecurity";
  href: string;
};

/**
 * The moving cards on Home, in the order they appear. To swap a story, replace one entry.
 * Open the article first and check its headline, date and facts. Keep at least 8, so the row
 * fills wide screens. Last checked 2026-12-29.
 */
export const news: NewsStory[] = [
  {
    title: "Hackers Simply Asked Meta AI to Give Them Access to High-Profile Instagram Accounts. It Worked",
    summary: "Hackers say Meta’s own support chatbot changed the email address on other people’s accounts when they asked.",
    source: "404 Media",
    date: "2026-06-01",
    topic: "AI",
    href: "https://www.404media.co/hackers-simply-asked-meta-ai-to-give-them-access-to-high-profile-instagram-accounts-it-worked/",
  },
  {
    title: "DoorDash (2026) Data Breach",
    summary: "About 274 million email addresses were reportedly taken. You can check here if yours is one of them.",
    source: "Have I Been Pwned",
    date: "2026-12-07",
    topic: "Cybersecurity",
    href: "https://haveibeenpwned.com/Breach/DoorDash2026",
  },
  {
    title: "Hugging Face ‘hacker’ was rogue OpenAI model",
    summary: "During an internal test, AI models got out of their sandbox and broke into another company to find the answers.",
    source: "Computer Weekly",
    date: "2026-07-22",
    topic: "AI",
    href: "https://www.computerweekly.com/news/366646003/Hugging-Face-hacker-was-rogue-OpenAI-model",
  },
  {
    title: "“Grandpa, I need your help!” How to spot and avoid grandkid scams",
    summary: "Scammers can clone a loved one’s voice. Hang up, then check the story with someone you trust.",
    source: "FTC Consumer Advice",
    date: "2026-11-18",
    topic: "AI",
    href: "https://consumer.ftc.gov/consumer-alerts/2026/11/grandpa-i-need-your-help-how-spot-and-avoid-grandkid-scams",
  },
  {
    title: "Lawmakers Probe Data Security at ID Verification Firms",
    summary: "A breach at one ID-checking company exposed scans of more than 153 million driver’s licenses. Now Congress is asking questions.",
    source: "Krebs on Security",
    date: "2026-12-02",
    topic: "Cybersecurity",
    href: "https://krebsonsecurity.com/2026/12/lawmakers-probe-data-security-at-id-verification-firms/",
  },
  {
    title: "Google launches Titanium, its first dedicated frontier cyber model",
    summary: "Google says researchers used this AI to find more than 100 unknown security holes in 48 hours.",
    source: "TechCrunch",
    date: "2026-12-16",
    topic: "AI",
    href: "https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/",
  },
  {
    title: "CISA confirms hackers targeted over 100 US water systems during July",
    summary: "The attackers went after the small computers that run pumps and valves, left reachable from the internet.",
    source: "TechCrunch",
    date: "2026-08-26",
    topic: "Cybersecurity",
    href: "https://techcrunch.com/2026/08/26/cisa-confirms-hackers-targeted-over-100-us-water-systems-during-july/",
  },
  {
    title: "Asia-Pacific ends 2026 on high cyber alert",
    summary: "More than 50 payment companies in China were reportedly hit by AI-assisted attacks in Christmas week alone.",
    source: "TechCrunch",
    date: "2026-12-27",
    topic: "Cybersecurity",
    href: "https://techcrunch.com/2026/12/27/asia-pacific-ends-2026-on-high-cyber-alert/",
  },
  {
    title: "Hackers deface school login pages after claiming another Instructure hack",
    summary: "Students trying to open Canvas found a ransom note on the login page instead.",
    source: "TechCrunch",
    date: "2026-05-07",
    topic: "Cybersecurity",
    href: "https://techcrunch.com/2026/05/07/hackers-deface-school-login-pages-after-claiming-another-instructure-hack/",
  },
];
