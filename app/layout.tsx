import type { Metadata } from "next";
import {
  Fraunces,
  Outfit,
  Source_Sans_3,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cyberhanu | Cybersecurity & AI that actually make sense",
  description:
    "Berhanu Jacob (BJ) tells the story of cybersecurity through storytelling and diagrams, one video at a time, for people who want cybersecurity and AI made understandable.",
};

const lookScript = `
(function () {
  try {
    var look = new URLSearchParams(window.location.search).get("look");
    document.documentElement.setAttribute("data-look", look === "dark" ? "dark" : "light");
  } catch (e) {
    document.documentElement.setAttribute("data-look", "light");
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-look="light"
      className={`${fraunces.variable} ${sourceSans.variable} ${outfit.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: lookScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
