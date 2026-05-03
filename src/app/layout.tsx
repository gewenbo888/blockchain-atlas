import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk, IBM_Plex_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/i18n/LangProvider";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const serif = IBM_Plex_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blockchain-atlas.psyverse.fun"),
  title: "Blockchain Atlas | 区块链图谱",
  description:
    "A structured atlas of how blockchain, cryptography, and decentralized systems evolved — timeline, technology layers, protocol comparison, zero-knowledge, ecosystem graph, and a deep dive on Psy Protocol's no-multisig ZK bridge. 一份结构化的图谱：区块链、密码学与去中心化系统的演进——时间线、技术分层、协议对比、零知识、生态图，以及对 Psy Protocol 无多签 ZK 跨链桥的深度解析。",
  keywords: [
    "blockchain history",
    "cryptography",
    "zero knowledge proof",
    "ZK rollup",
    "DeFi",
    "Layer 2",
    "Psy Protocol",
    "ZK bridge",
    "Bitcoin",
    "Ethereum",
    "decentralization",
    "区块链",
    "密码学",
    "零知识证明",
    "ZK 跨链桥",
    "Psy 协议",
    "Layer 2 扩容",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Blockchain Atlas · 区块链图谱" }],
    title: "Blockchain Atlas — The evolution of blockchain, cryptography, and decentralized systems",
    description:
      "Timeline + technology layers + protocol comparison + zero-knowledge + ecosystem graph + Psy Protocol deep dive. Bilingual.",
    url: "https://blockchain-atlas.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Blockchain Atlas",
    description:
      "A structured atlas of how blockchain evolved — timeline, technology, ZK, and the Psy Protocol deep dive.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#060810" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
