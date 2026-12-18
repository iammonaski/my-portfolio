import type { Metadata } from "next";
import { JetBrains_Mono, Press_Start_2P } from "next/font/google";
import localFont from "next/font/local";
import GridLines from "@/components/GridLines";
import Header from "@/components/Header";
import SideNav from "@/components/SideNav";
import SmoothScroll from "@/components/SmoothScroll";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";
import "./globals.css";

// Satoshi, served locally. Not on Google Fonts. Only the weights the UI uses
// are shipped; there is no 600, so headings use medium (500) above regular.
const satoshi = localFont({
  variable: "--font-satoshi",
  display: "swap",
  src: [
    { path: "../fonts/Satoshi-Regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/Satoshi-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/Satoshi-Bold.otf", weight: "700", style: "normal" },
  ],
});

// Labels, metadata and status text. next/font only loads the weights we ask
// for, so the 400 and 500 the UI actually uses are the only ones shipped.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

// The pixel face ReactBits uses for its Shuffle wordmark. Latin only: the
// wordmark is set in English, and the full glyph set is large for one line.
const pressStart = Press_Start_2P({
  subsets: ["latin"],
  variable: "--font-pixel",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://monaski.vercel.app"),
  title: "Monaski | Full-Stack Engineer",
  description:
    "Monaski is Ojomona Ethan Inedu, a full-stack engineer building reliable systems and thoughtful digital products.",
  openGraph: {
    title: "Monaski | Full-Stack Engineer",
    description:
      "Reliable systems and thoughtful digital products by Ojomona Ethan Inedu.",
    url: "/",
    siteName: "Monaski",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Monaski | Full-Stack Engineer",
    description:
      "Reliable systems and thoughtful digital products by Ojomona Ethan Inedu.",
    creator: "@monaski_",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${satoshi.variable} ${jetbrainsMono.variable} ${pressStart.variable}`}
      >
        <SmoothScroll />
        <AnalyticsTracker />
        <GridLines />
        <Header />
        <SideNav />
        {children}
      </body>
    </html>
  );
}
