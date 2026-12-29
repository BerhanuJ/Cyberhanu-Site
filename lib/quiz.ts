export type QuizOption = { label: string; points: number };

export type QuizQuestion = {
  id: string;
  /** Short name of the habit, used in the list of fixes. */
  habit: string;
  question: string;
  options: QuizOption[];
  /** The next step, shown to anyone who didn't get full points. */
  tip: string;
};

export type QuizTopic = { name: string; questions: QuizQuestion[] };

/**
 * To swap a topic, change its entry here. The quiz, the results, the email and Home's example follow.
 * Every question is worth 10 points, so ten questions make 100%.
 * The advice follows CISA's Secure Our World, NIST SP 800-63B and the FTC's consumer advice.
 */
export const quizTopics: QuizTopic[] = [
  {
    name: "Phishing",
    questions: [
      {
        id: "messages",
        habit: "Links in messages",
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
        id: "attachments",
        habit: "Unexpected attachments",
        question: "An email has an invoice attached for something you don’t remember buying. What do you do?",
        options: [
          { label: "Open it to see what it is", points: 0 },
          { label: "Reply and ask what it’s for", points: 2 },
          { label: "Open it if the sender’s address looks right", points: 4 },
          { label: "Leave it closed and check with the company another way", points: 10 },
        ],
        tip: "Don’t open files you didn’t expect, even from a name you know. Contact the company through a website or phone number you already trust.",
      },
    ],
  },
  {
    name: "Passwords",
    questions: [
      {
        id: "passwords",
        habit: "Reused passwords",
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
        habit: "Two-step verification",
        question: "What protects your main email account besides a password?",
        options: [
          { label: "Nothing, or I’m not sure", points: 0 },
          { label: "A code sent by text message", points: 6 },
          { label: "A code or prompt from an app", points: 8 },
          { label: "A passkey or a security key", points: 10 },
        ],
        tip: "Your email can reset most of your other passwords, so protect it first. Turn on two-step verification, and use a passkey or security key if your provider offers one.",
      },
    ],
  },
  {
    name: "Downloads",
    questions: [
      {
        id: "downloads",
        habit: "Where your apps come from",
        question: "You need a new app or program. Where do you get it?",
        options: [
          { label: "Whatever comes up first in a search, ads included", points: 0 },
          { label: "A site with free downloads", points: 2 },
          { label: "I search for it and pick a site that looks right", points: 5 },
          { label: "The official app store, or the maker’s own site", points: 10 },
        ],
        tip: "Use your device’s app store, or type the maker’s address yourself. Skip download ads and free copies of paid apps, movies and games, because they often carry malware.",
      },
      {
        id: "popups",
        habit: "Fake virus warnings",
        question: "A web page suddenly warns that your computer has a virus. What do you do?",
        options: [
          { label: "Call the number on the screen", points: 0 },
          { label: "Download the cleanup tool it offers", points: 0 },
          { label: "Close the page and carry on", points: 7 },
          { label: "Close the page and scan with security software I already have", points: 10 },
        ],
        tip: "Never call a number or download a tool from a pop-up. Close the page, then run a scan with security software you already trust.",
      },
    ],
  },
  {
    name: "Social Engineering",
    questions: [
      {
        id: "calls",
        habit: "Urgent calls for money",
        question: "A family member calls in a panic and needs money right now. It sounds just like them. What do you do?",
        options: [
          { label: "Send it, because I know that voice", points: 0 },
          { label: "Ask a few questions, then send it", points: 4 },
          { label: "Hang up and call them back on the number I already have", points: 10 },
        ],
        tip: "AI can copy a voice from a short clip. Hang up and call back on a number you already have, or agree on a family code word ahead of time.",
      },
      {
        id: "codes",
        habit: "Sharing codes",
        question: "Your bank’s “fraud team” calls and asks for the code you were just texted. What do you do?",
        options: [
          { label: "Read them the code", points: 0 },
          { label: "Ask them to prove who they are, then share it", points: 2 },
          { label: "Keep the code to myself, but stay on the call", points: 6 },
          { label: "Hang up and call the number on the back of my card", points: 10 },
        ],
        tip: "Never share a verification code with someone who calls you, whoever they say they are. Hang up, then call the number on your card.",
      },
    ],
  },
  {
    name: "Software Updates",
    questions: [
      {
        id: "updates",
        habit: "Installing updates",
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
        id: "old-devices",
        habit: "Devices that are too old",
        question: "Do your phone, computer and home router still get updates from their makers?",
        options: [
          { label: "I’ve never checked", points: 0 },
          { label: "Some don’t, and I still use them for everything", points: 2 },
          { label: "Some don’t, but I keep them away from important accounts", points: 5 },
          { label: "Yes, and I replace a device when its updates stop", points: 10 },
        ],
        tip: "Look up whether your phone, computer and router still get updates. Replace any that don’t, because new holes in them won’t get fixed.",
      },
    ],
  },
];

/** Every question in order, with the name of its topic. */
export const quizQuestions = quizTopics.flatMap(({ name, questions }) =>
  questions.map((item) => ({ ...item, topic: name })),
);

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

/** Turns the chosen option of every question into a 0 to 100% score, in total and for each topic. */
export function scoreQuiz(answers: QuizAnswers) {
  const percentOf = (questions: QuizQuestion[]) => {
    const points = questions.map((item) => item.options[answers[item.id]]?.points ?? 0);
    return Math.round(points.reduce((sum, value) => sum + value, 0) * (10 / questions.length));
  };
  const areas = quizTopics.map(({ name, questions }) => ({
    topic: name,
    percent: percentOf(questions),
  }));
  const score = percentOf(quizQuestions);
  const level = levels.find((item) => score >= item.from) ?? levels[levels.length - 1];
  // Weakest first. Equal scores keep the order of the questions.
  const fixes = quizQuestions
    .map((item) => ({ ...item, percent: percentOf([item]) }))
    .filter((item) => item.percent < 100)
    .sort((a, b) => a.percent - b.percent);
  return { score, level, areas, fixes };
}

/**
 * The made-up visitors behind the example on Home: which option each one chose, question by question.
 * Home counts from one to the next, so the scores go up and down. Keep them at two digits, so the
 * card never changes size.
 */
const exampleChoices = [
  [2, 3, 2, 1, 3, 2, 1, 2, 3, 2],
  [0, 3, 1, 0, 2, 0, 1, 2, 2, 0],
  [3, 3, 3, 2, 3, 2, 2, 3, 2, 3],
  [2, 2, 3, 1, 1, 2, 1, 2, 1, 2],
  [3, 2, 2, 2, 3, 3, 2, 2, 2, 2],
  [0, 1, 0, 1, 1, 0, 1, 1, 1, 1],
];

export const exampleResults = exampleChoices.map((choices) => {
  const { score, areas } = scoreQuiz(
    Object.fromEntries(quizQuestions.map((item, index) => [item.id, choices[index]])),
  );
  return { score, areas };
});
