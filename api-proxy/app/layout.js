import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Insighta — AI Web Summarizer Chrome Extension",
  description:
    "Extract readable webpage content, summarize it with Google Gemini 2.5 Flash through a secure Next.js proxy, and read key insights side-by-side in Chrome's Side Panel.",
  openGraph: {
    title: "Insighta — AI Web Summarizer Chrome Extension",
    description:
      "Instant key insights, structured bullet summaries, and reading time estimates right inside Chrome's Side Panel.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
