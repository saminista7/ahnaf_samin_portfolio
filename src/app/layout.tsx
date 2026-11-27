import type { Metadata } from "next";
import { Caveat, DM_Sans, Poppins } from "next/font/google";
import "./globals.css";
import "./motion.css";

const display = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const hand = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-hand" });

export const metadata: Metadata = {
  title: "Ahnaf Samin | AI Engineer",
  description:
    "AI Engineer building agentic AI products end to end: multi-agent orchestration, retrieval, voice interfaces and evaluation. Author of three peer-reviewed deep learning papers.",
  metadataBase: new URL("https://ahnaf-samin-portfolio.vercel.app"),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
