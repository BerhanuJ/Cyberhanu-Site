export type QuizOption = { label: string; points: number };

export type QuizQuestion = {
  id: string;
  /** Short name used in the results. */
  topic: string;
  question: string;
  options: QuizOption[];
  /** The next step, shown to anyone who didn't get full points. */
  tip: string;
};

/**
 * Every question is worth 10 points, so ten questions make 100%.
 * The advice follows CISA's Secure Our World, NIST SP 800-63B and the FTC's consumer alerts.
 */
export const quizQuestions: QuizQuestion[] = [
  {
    id: "passwords",
    topic: "Passwords",
    question: "How do you handle your passwords?",
    options: [
      { label: "I use the same one, or a few, almost everywhere", points: 0 },
      { label: "I change a favorite a little for each site", points: 3 },
      { label: "Most are different, and I remember them or write them down", points: 6 },
      { label: "Every account has its own, saved in a password manager", points: 10 },
    ],
    tip: "Use a password manager to create and remember a different long password for every account. Start with your email and your bank.",
  },
  {
    id: "email",
    topic: "Your main email",
    question: "What protects your main email account besides a password?",
    options: [
      { label: "Nothing, or I’m not sure", points: 0 },
      { label: "A code sent by text message", points: 6 },
      { label: "A code or prompt from an app", points: 8 },
      { label: "A passkey or a security key", points: 10 },
    ],
    tip: "Your email can reset most of your other passwords, so protect it first. Turn on two-step verification, and use a passkey or security key if your provider offers one.",
  },
  {
    id: "accounts",
    topic: "Your other accounts",
    question: "Which other accounts have two-step verification turned on?",
    options: [
      { label: "None, or I’m not sure", points: 0 },
      { label: "Only where the site forced me to", points: 3 },
      { label: "The important ones, like my bank", points: 7 },
      { label: "Every account that offers it", points: 10 },
    ],
    tip: "Turn on two-step verification for your bank, social media and shopping accounts. It helps keep people out even when they have your password.",
  },
  {
    id: "updates",
    topic: "Updates",
    question: "Your phone or computer says an update is ready. What happens?",
    options: [
      { label: "I ignore it for as long as I can", points: 0 },
      { label: "I get to it in a few weeks", points: 4 },
      { label: "I install it within a few days", points: 8 },
      { label: "Updates install automatically", points: 10 },
    ],
    tip: "Turn on automatic updates for your phone, computer, browser and apps. Updates close holes that criminals already know about.",
  },
  {
    id: "messages",
    topic: "Suspicious messages",
    question: "A text from “your bank” says your account is locked, with a link to fix it. What do you do?",
    options: [
      { label: "Tap the link and sign in", points: 0 },
      { label: "Reply and ask if it’s real", points: 2 },
      { label: "Check whether the link looks right, then decide", points: 4 },
      { label: "Leave the link alone and open my bank’s app myself", points: 10 },
    ],
    tip: "Don’t use the link in a message you didn’t expect. Open the app, or type the address yourself, and check there.",
  },
  {
    id: "calls",
    topic: "Urgent calls",
    question: "A family member calls in a panic and needs money right now. It sounds just like them. What do you do?",
    options: [
      { label: "Send it, because I know that voice", points: 0 },
      { label: "Ask a few questions, then send it", points: 4 },
      { label: "Hang up and call them back on the number I already have", points: 10 },
    ],
    tip: "AI can copy a voice from a short clip. Hang up and call back on a number you already have, or agree on a family code word ahead of time.",
  },
  {
    id: "lock",
    topic: "Lost phone",
    question: "If you lost your phone today, how protected would it be?",
    options: [
      { label: "It has no lock", points: 0 },
      { label: "It has a simple code, like 1234 or a birthday", points: 3 },
      { label: "It has a strong code, or face or fingerprint unlock", points: 7 },
      { label: "It’s locked like that, and I could find or erase it remotely", points: 10 },
    ],
    tip: "Use a code of six digits or more that nobody could guess, and turn on Find My iPhone or Find Hub for Android so you can lock or erase a lost phone.",
  },
  {
    id: "backups",
    topic: "Backups",
    question: "Your computer or phone dies tonight. What happens to your photos and files?",
    options: [
      { label: "They’re gone", points: 0 },
      { label: "I’d get some back, from an old copy", points: 4 },
      { label: "They back up automatically to one place", points: 8 },
      { label: "They back up automatically, and I keep a second copy", points: 10 },
    ],
    tip: "Turn on automatic backups, then keep a second copy of what matters somewhere separate, like a drive you unplug.",
  },
  {
    id: "breaches",
    topic: "Data breaches",
    question: "A company you use says your data was stolen. What do you do?",
    options: [
      { label: "Nothing. It happens all the time", points: 0 },
      { label: "Change my password on that site", points: 6 },
      { label: "Change it there and anywhere else I used it, and watch my accounts", points: 10 },
    ],
    tip: "Change the stolen password everywhere you used it, then watch your accounts. In the US, you can also freeze your credit for free.",
  },
  {
    id: "ai",
    topic: "AI tools",
    question: "What do you share with AI chatbots?",
    options: [
      { label: "Anything, including passwords or private documents", points: 0 },
      { label: "Work or personal details, without thinking much about it", points: 3 },
      { label: "I leave out most private details", points: 7 },
      { label: "Nothing private, and I’ve checked the privacy settings. Or I don’t use them", points: 10 },
    ],
    tip: "Leave passwords, ID numbers and private work out of chatbots, and check the settings for whether your chats are used for training.",
  },
];

const levels = [
  {
    from: 90,
    title: "Squeaky clean",
    summary: "Your habits are strong. Keep them up, and help someone else with theirs.",
  },
  {
    from: 70,
    title: "Pretty clean",
    summary: "You have good habits. A few fixes would close the gaps that are left.",
  },
  {
    from: 40,
    title: "Needs a good scrub",
    summary: "You have a start. The fixes below would make the biggest difference.",
  },
  {
    from: 0,
    title: "Time for a deep clean",
    summary: "You’d be an easy target right now, and that’s fixable. Start with the first fix below.",
  },
];

export type QuizAnswers = Record<string, number>;

/** Turns the chosen option of every question into a 0 to 100% score. */
export function scoreQuiz(answers: QuizAnswers) {
  const areas = quizQuestions.map((item) => {
    const best = Math.max(...item.options.map((option) => option.points));
    const points = item.options[answers[item.id]]?.points ?? 0;
    return { ...item, percent: Math.round((points / best) * 100) };
  });
  const score = Math.round(areas.reduce((sum, area) => sum + area.percent, 0) / areas.length);
  const level = levels.find((item) => score >= item.from) ?? levels[levels.length - 1];
  // Weakest first. Equal scores keep the order of the questions, most important first.
  const fixes = areas.filter((area) => area.percent < 100).sort((a, b) => a.percent - b.percent);
  return { score, level, areas, fixes };
}

/** The made-up visitor behind the example on Home: which option they chose for each question. */
const exampleChoices = [2, 2, 1, 3, 2, 2, 1, 1, 1, 2];

export const exampleResults = scoreQuiz(
  Object.fromEntries(quizQuestions.map((item, index) => [item.id, exampleChoices[index]])),
);
