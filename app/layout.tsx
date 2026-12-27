import type { Metadata } from "next";
import { Familjen_Grotesk, Fraunces, Gochi_Hand, Source_Sans_3 } from "next/font/google";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import "./globals.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
});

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

const gochiHand = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gochi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cyberhanu | Cybersecurity and AI that actually make sense",
  description:
    "Berhanu Jacob (BJ) tells the story of cybersecurity through storytelling and diagrams, one video at a time, for people who want cybersecurity and AI made understandable.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Lets Next.js open pages at the top at once, without the smooth scroll.
      data-scroll-behavior="smooth"
      className={`${familjen.variable} ${fraunces.variable} ${sourceSans.variable} ${gochiHand.variable}`}
    >
      <body>
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
