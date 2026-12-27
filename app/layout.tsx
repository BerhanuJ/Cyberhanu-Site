import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import "./globals.css";

/** Stands in for Helvetica Neue where it isn't installed. Not preloaded, so Apple devices skip the download. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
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
      className={inter.variable}
    >
      <body>
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
