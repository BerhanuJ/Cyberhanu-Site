/**
 * The certificates lesson: its words and what the diagram does at each step.
 * The page is app/learn/certificates, the player is components/lesson/CertificateLesson.tsx.
 */

export type Place = "client" | "wifi" | "attacker" | "server" | "authority";
export type Cargo = "open" | "page" | "locked" | "cert" | "fake";
export type CheckId = "name" | "date" | "signer" | "key";
export type Tone = "plain" | "good" | "bad";

export type View = {
  screen: "blank" | "page" | "warning";
  /** Drawn in royal blue once the connection is encrypted. */
  secure: boolean;
  /** What each place sees or says, on a card above it. */
  says: Partial<Record<Place, { text: string; tone?: Tone }>>;
  checks: Partial<Record<CheckId, "pass" | "fail">>;
};

/** One moment of the animation. `set` changes the diagram as the beat starts. */
export type Beat = {
  ms: number;
  note: string;
  move?: { from: Place; to: Place; cargo: Cargo; text: string };
  set?: Partial<View>;
};

export const blankView: View = { screen: "blank", secure: false, says: {}, checks: {} };

export const site = "yourbank.example";
const message = "Send $50 to Sam";
const changed = "Send $5,000 to Max";
const scrambled = "k9$Xq!7vR#2m";

const TRIP = 1700;
const READ = 2300;

/* Step 1 ------------------------------------------------------------------- */

const visit: Beat[] = [
  {
    ms: TRIP,
    note: "Your browser asks the server for the page.",
    move: { from: "client", to: "server", cargo: "open", text: "Can I see the page?" },
  },
  {
    ms: 1300,
    note: "The server gets the request and finds the page.",
    set: { says: { server: { text: "Sure, here it is" } } },
  },
  {
    ms: TRIP,
    note: "The server sends the page back.",
    set: { says: {} },
    move: { from: "server", to: "client", cargo: "page", text: "The page" },
  },
  {
    ms: 0,
    note: "The page shows up on your screen. This trip happens every time you click.",
    set: { screen: "page" },
  },
];

/* Step 2 ------------------------------------------------------------------- */

const attackOpen = (tamper: boolean): Beat[] => [
  {
    ms: TRIP,
    note: "You send a message. It goes through the attacker first.",
    set: { screen: "page" },
    move: { from: "client", to: "attacker", cargo: "open", text: message },
  },
  {
    ms: READ,
    note: tamper ? "The attacker rewrites your message." : "Nothing is hidden, so the attacker reads all of it.",
    set: {
      says: {
        attacker: { text: tamper ? `Changed to “${changed}”` : `I can read “${message}”`, tone: "bad" },
      },
    },
  },
  {
    ms: TRIP,
    note: "Then they pass it along, so nothing looks wrong.",
    move: { from: "attacker", to: "server", cargo: "open", text: tamper ? changed : message },
  },
  {
    ms: 0,
    note: tamper
      ? "The bank does what the message says. It can’t tell that you didn’t write it."
      : "The bank gets your message. Neither of you knows someone was reading.",
    set: {
      says: {
        attacker: { text: tamper ? `Changed to “${changed}”` : `I can read “${message}”`, tone: "bad" },
        server: { text: tamper ? "OK, $5,000 to Max" : "OK, $50 to Sam", tone: tamper ? "bad" : "plain" },
      },
    },
  },
];

/* Step 4 ------------------------------------------------------------------- */

const signing: Beat[] = [
  {
    ms: TRIP,
    note: "The website asks a certificate authority for a certificate.",
    move: { from: "server", to: "authority", cargo: "open", text: "I run this site" },
  },
  {
    ms: READ,
    note: `The authority makes the website prove that it controls ${site}.`,
    set: { says: { authority: { text: "Prove it first" } } },
  },
  {
    ms: 1500,
    note: "The proof checks out, so the authority signs the certificate.",
    set: { says: { authority: { text: "Checked and signed", tone: "good" } } },
  },
  {
    ms: TRIP,
    note: "The signed certificate goes to the website’s server.",
    move: { from: "authority", to: "server", cargo: "cert", text: "Signed certificate" },
  },
  {
    ms: 0,
    note: "Your browser already has a list of authorities it trusts, so it will know this signature.",
    set: {
      says: {
        server: { text: "Certificate ready", tone: "good" },
        client: { text: "I trust that signer", tone: "good" },
      },
    },
  },
];

/* Step 5 ------------------------------------------------------------------- */

export const checkList: { id: CheckId; label: string }[] = [
  { id: "name", label: "Name matches the address" },
  { id: "date", label: "Still in date" },
  { id: "signer", label: "Signed by someone trusted" },
  { id: "key", label: "Has the matching private key" },
];

const passes: Record<CheckId, string> = {
  name: `The name on it is ${site}, the same as the address you typed.`,
  date: "It hasn’t expired.",
  signer: "The signature is from an authority on the browser’s list.",
  key: "The server proves it holds the private key that goes with it.",
};

const certificates = {
  real: { fails: null, verdict: "All four checks pass. The page opens." },
  expired: { fails: "date", verdict: "The date has passed, so the browser stops and warns you." },
  wrong: { fails: "name", verdict: "It belongs to a different website, so the browser stops and warns you." },
  homemade: {
    fails: "signer",
    verdict: "The site signed it itself. Nobody the browser trusts vouches for it, so you get a warning.",
  },
  stolen: {
    fails: "key",
    verdict: "It’s a perfect copy, but the copier doesn’t have the private key. The connection fails.",
  },
} as const satisfies Record<string, { fails: CheckId | null; verdict: string }>;

const checking = (choice: string): Beat[] => {
  const { fails, verdict } = certificates[choice as keyof typeof certificates];
  const beats: Beat[] = [
    {
      ms: 1300,
      note: "Your browser asks the server to prove who it is.",
      move: { from: "client", to: "server", cargo: "open", text: "Who are you?" },
    },
    {
      ms: 1500,
      note: "The server sends its certificate.",
      move: {
        from: "server",
        to: "client",
        cargo: fails ? "fake" : "cert",
        text: "My certificate",
      },
    },
  ];
  const done: View["checks"] = {};
  for (const { id } of checkList) {
    done[id] = id === fails ? "fail" : "pass";
    beats.push({
      ms: id === fails ? 1200 : 1400,
      note: id === fails ? "Something is wrong here." : passes[id],
      set: { checks: { ...done } },
    });
    if (id === fails) break;
  }
  beats.push({ ms: 0, note: verdict, set: { screen: fails ? "warning" : "page", secure: !fails } });
  return beats;
};

/* Step 6 ------------------------------------------------------------------- */

const attackLocked = (tamper: boolean): Beat[] => [
  {
    ms: READ,
    note: "The certificate checked out, so your browser and the bank set up secret keys only they know.",
    set: {
      screen: "page",
      secure: true,
      says: { client: { text: "Keys ready", tone: "good" }, server: { text: "Keys ready", tone: "good" } },
    },
  },
  {
    ms: TRIP,
    note: "Your message is scrambled before it leaves your device.",
    set: { says: {} },
    move: { from: "client", to: "attacker", cargo: "locked", text: scrambled },
  },
  {
    ms: READ,
    note: tamper
      ? "The attacker can’t read it, so they change some of it blindly."
      : "The attacker is still in the middle, but all they get is nonsense.",
    set: { says: { attacker: { text: tamper ? "Changed… something?" : `All I see is ${scrambled}` } } },
  },
  {
    ms: TRIP,
    note: "They pass it along.",
    move: { from: "attacker", to: "server", cargo: "locked", text: tamper ? "k9$Xq!0000#2m" : scrambled },
  },
  {
    ms: 0,
    note: tamper
      ? "The bank can tell the message was touched, so it throws it away."
      : "Only the bank can unlock it. Your message arrives private and unchanged.",
    set: {
      says: {
        attacker: { text: tamper ? "Changed… something?" : `All I see is ${scrambled}` },
        server: tamper
          ? { text: "Tampered with. Rejected.", tone: "good" }
          : { text: `“${message}”`, tone: "good" },
      },
    },
  },
];

/* Step 7 ------------------------------------------------------------------- */

const fakeCertificate: Beat[] = [
  {
    ms: TRIP,
    note: "You open your bank’s website. The attacker answers instead.",
    move: { from: "client", to: "attacker", cargo: "open", text: "Are you my bank?" },
  },
  {
    ms: TRIP,
    note: "They send a certificate they made themselves.",
    move: { from: "attacker", to: "client", cargo: "fake", text: "Yes, trust me" },
  },
  {
    ms: 0,
    note: "The signature isn’t from anyone your browser trusts, so it stops you. What do you do?",
    set: { screen: "warning", says: { client: { text: "This connection isn’t private", tone: "bad" } } },
  },
];

const goBack: Beat[] = [
  {
    ms: 0,
    note: "Good call. You left before sending anything, so the attacker gets nothing.",
    set: {
      screen: "blank",
      says: { client: { text: "Nothing was sent", tone: "good" }, attacker: { text: "I got nothing" } },
    },
  },
];

const ignoreWarning: Beat[] = [
  {
    ms: TRIP,
    note: "Your message is locked, but with the attacker’s keys instead of the bank’s.",
    set: { screen: "page" },
    move: { from: "client", to: "attacker", cargo: "locked", text: scrambled },
  },
  {
    ms: READ,
    note: "So the attacker can unlock it and read it.",
    set: { says: { attacker: { text: `Unlocked: “${message}”`, tone: "bad" } } },
  },
  {
    ms: TRIP,
    note: "They change it and send it on to the real bank.",
    move: { from: "attacker", to: "server", cargo: "locked", text: changed },
  },
  {
    ms: 0,
    note: "That warning was the only thing protecting you. When you see it, go back.",
    set: {
      says: {
        attacker: { text: `Unlocked: “${message}”`, tone: "bad" },
        server: { text: "OK, $5,000 to Max", tone: "bad" },
      },
    },
  },
];

/* Step 8 ------------------------------------------------------------------- */

export type Switches = { attacker: boolean; certificate: boolean; ignore: boolean };

export const sandbox = ({ attacker, certificate, ignore }: Switches): Beat[] => {
  if (attacker && !certificate) return attackOpen(true);
  if (attacker) {
    return ignore ? [...fakeCertificate.slice(0, 2), ...ignoreWarning] : [...fakeCertificate.slice(0, 2), ...goBack];
  }
  return [
    {
      ms: TRIP,
      note: certificate ? "Your message travels scrambled." : "Your message travels in the open.",
      set: { screen: "page", secure: certificate },
      move: {
        from: "client",
        to: "server",
        cargo: certificate ? "locked" : "open",
        text: certificate ? scrambled : message,
      },
    },
    {
      ms: 0,
      note: certificate
        ? "It arrives private and unchanged. Now try adding the attacker."
        : "It arrives, but only because nobody was in the way. Now try adding the attacker.",
      set: { says: { server: { text: `“${message}”`, tone: certificate ? "good" : "plain" } } },
    },
  ];
};

/* The steps ---------------------------------------------------------------- */

export type Choice = { id: string; label: string; beats: Beat[] };

export type Step = {
  /** Under the step's number. */
  label: string;
  title: string;
  text: string[];
  keyIdea: string;
  places: Place[];
  /** Shown before anything plays. */
  start: string;
  /** What the visitor can play. The first one plays when the step opens, if `autoplay` is set. */
  choices: Choice[];
  autoplay?: boolean;
  /** Offered once the first choice has played to the end. */
  after?: Choice[];
  kind?: "card" | "checks" | "sandbox";
};

export const steps: Step[] = [
  {
    label: "Connect",
    title: "You’re the client, the website is the server",
    text: [
      "When you open a website, your browser is the client. It asks for something.",
      "The server is a computer somewhere else that holds the website. It answers.",
      "In between are networks you don’t control, like the Wi-Fi you’re on.",
    ],
    keyIdea: "Every click is a question from a client and an answer from a server.",
    places: ["client", "wifi", "server"],
    start: `Press the button to open ${site}.`,
    choices: [{ id: "visit", label: "Open the website", beats: visit }],
  },
  {
    label: "Attack",
    title: "Someone gets in the middle",
    text: [
      "Say you join free café Wi-Fi, but an attacker is running it. Now everything you send goes through them.",
      "This is a man-in-the-middle attack. In this example the bank has no certificate, so nothing you send is protected.",
    ],
    keyIdea: "Without protection, whoever is in the middle can read your messages and change them.",
    places: ["client", "attacker", "server"],
    start: "",
    autoplay: true,
    choices: [
      { id: "read", label: "Attacker reads it", beats: attackOpen(false) },
      { id: "change", label: "Attacker changes it", beats: attackOpen(true) },
    ],
  },
  {
    label: "Certificate",
    title: "A certificate is a website’s ID card",
    text: [
      "How do you know you’re talking to your bank and not someone pretending to be it? The website shows a certificate.",
      "Like an ID card, it says who it belongs to, who issued it and when it runs out.",
    ],
    keyIdea: "A certificate ties a website’s name to its public key.",
    places: [],
    start: "Tap each part of the certificate to see what it does.",
    choices: [],
    kind: "card",
  },
  {
    label: "Signing",
    title: "Someone trusted has to sign it",
    text: [
      "Anyone can make an ID card at home, so who issued it matters. Certificates come from a certificate authority.",
      "The authority checks that the website controls its name, then signs the certificate. Your device comes with a list of the authorities it trusts.",
    ],
    keyIdea: "You don’t have to know the website. You both rely on someone who checked.",
    places: ["client", "server", "authority"],
    start: "",
    autoplay: true,
    choices: [{ id: "sign", label: "Play it again", beats: signing }],
  },
  {
    label: "Checks",
    title: "Your browser checks it for you",
    text: [
      "Before the page opens, your browser checks the certificate. It takes a fraction of a second.",
      "Try the bad ones too, and see which check catches each one.",
    ],
    keyIdea: "If one check fails, the browser stops and warns you.",
    places: ["client", "server"],
    start: "",
    autoplay: true,
    kind: "checks",
    choices: [
      { id: "real", label: "Real", beats: checking("real") },
      { id: "expired", label: "Expired", beats: checking("expired") },
      { id: "wrong", label: "Wrong name", beats: checking("wrong") },
      { id: "homemade", label: "Homemade", beats: checking("homemade") },
      { id: "stolen", label: "Stolen copy", beats: checking("stolen") },
    ],
  },
  {
    label: "Locked",
    title: "Now the messages are locked",
    text: [
      "Once the certificate checks out, your browser and the server set up secret keys and scramble everything they send. That’s the S in HTTPS.",
      "The attacker can still see that you’re talking to the bank. They can’t see what you’re saying.",
    ],
    keyIdea: "The attacker didn’t go away. They just can’t read your messages, or change them without getting caught.",
    places: ["client", "attacker", "server"],
    start: "",
    autoplay: true,
    choices: [
      { id: "read", label: "Attacker reads it", beats: attackLocked(false) },
      { id: "change", label: "Attacker changes it", beats: attackLocked(true) },
    ],
  },
  {
    label: "Fake ID",
    title: "So the attacker tries a fake ID",
    text: [
      "The attacker’s next move is to pretend to be the bank. For that they need the bank’s certificate, and no trusted authority should give them one.",
      "So they make their own, and your browser notices. What happens next is up to you.",
    ],
    keyIdea: "A certificate warning can mean someone is in the middle. Don’t click past it.",
    places: ["client", "attacker", "server"],
    start: "",
    autoplay: true,
    choices: [{ id: "fake", label: "Start over", beats: fakeCertificate }],
    after: [
      { id: "back", label: "Go back", beats: goBack },
      { id: "ignore", label: "Continue anyway", beats: ignoreWarning },
    ],
  },
  {
    label: "Your turn",
    title: "Now break it yourself",
    text: [
      "Flip the switches, send the message and see who ends up reading it.",
      "Can you find the setup where the attacker is there and still gets nothing?",
    ],
    keyIdea: "The certificate only protects you if you listen to the warning.",
    places: ["client", "server"],
    start: "Pick your switches, then send the message.",
    choices: [],
    kind: "sandbox",
  },
];

/** The parts of the certificate in step 3. */
export const certificateParts = [
  {
    id: "name",
    label: "Belongs to",
    value: site,
    text: "The website’s name. Your browser compares it with the address you’re visiting.",
  },
  {
    id: "issuer",
    label: "Issued by",
    value: "Example Trust Authority",
    text: "The certificate authority that checked the website and vouches for it.",
  },
  {
    id: "date",
    label: "Runs out",
    value: "In 60 days",
    text: "Certificates expire on purpose, so websites have to keep proving that they control their name.",
  },
  {
    id: "key",
    label: "Public key",
    value: "04 8F 2C 71 … E9",
    text: "Anyone can see this key. Its partner, the private key, never leaves the server. Together they let the server prove the certificate is its own.",
  },
  {
    id: "signature",
    label: "Signature",
    value: "Signed by the authority",
    text: "The authority’s seal. Change one letter on the certificate and the signature stops matching.",
  },
] as const;

/** Under the lesson. */
export const takeaways = [
  {
    title: "You know who you’re talking to",
    text: "The certificate shows you reached the website in the address bar, not someone in between.",
  },
  {
    title: "Nobody else can read it",
    text: "Your passwords, messages and card numbers are scrambled on the way there and back.",
  },
  {
    title: "Nobody can change it",
    text: "If someone touches a message on the way, the other side notices and rejects it.",
  },
];
