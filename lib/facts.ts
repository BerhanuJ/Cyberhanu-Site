export type Fact = {
  /** The part that gets highlighted. It reads as the start of the sentence. */
  key: string;
  text: string;
  source: { label: string; href: string };
};

/**
 * Home's facts. Take each number from the original report, say exactly what it measures,
 * and update them when the yearly reports come out. Last checked 2026-12-29.
 */
export const facts: Fact[] = [
  {
    // "Phish-prone Percentage" before training: 33.2%, measured with simulated phishing.
    key: "1 in 3",
    text: "employees is likely to fall for a phishing email before getting any security training.",
    source: {
      label: "KnowBe4 Phishing Benchmarking Report, 2026",
      href: "https://blog.knowbe4.com/2026-phishing-industry-benchmarking-report",
    },
  },
  {
    key: "3,322",
    text: "data breaches and leaks were tracked in the U.S. in 2025, the most ever in one year.",
    source: {
      label: "Identity Theft Resource Center, 2025 report",
      href: "https://www.idtheftcenter.org/post/2025-annual-data-breach-report-record-number-compromises/",
    },
  },
  {
    // $20.877 billion.
    key: "$20.9 billion",
    text: "in losses to internet crime was reported to the FBI in 2025, up 26% in a year.",
    source: {
      label: "FBI Internet Crime Report, 2025",
      href: "https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf",
    },
  },
  {
    // Verizon's "human element": errors, social engineering and misuse.
    key: "62%",
    text: "of data breaches involved a person, such as someone making a mistake or falling for a trick.",
    source: {
      label: "Verizon Data Breach Investigations Report, 2026",
      href: "https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf",
    },
  },
  {
    // The FBI's "AI Related" descriptor: the complaint refers to AI. $893,346,472.
    key: "$893 million",
    text: "of the losses reported to the FBI in 2025 came from complaints that mentioned AI.",
    source: {
      label: "FBI Internet Crime Report, 2025",
      href: "https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf",
    },
  },
];
