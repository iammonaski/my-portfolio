import type { Metadata } from "next";
import localFont from "next/font/local";
import GridLines from "@/components/GridLines";
import Header from "@/components/Header";
import SideNav from "@/components/SideNav";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const display = localFont({
  src: "../fonts/BricolageGrotesque.ttf",
  variable: "--font-apple",
  display: "swap",
});
const body = localFont({
  src: "../fonts/lato/Lato-Regular.ttf",
  variable: "--font-lato",
  display: "swap",
});
const serif = localFont({
  src: "../fonts/apple_fonts/AppleGaramond.ttf",
  variable: "--font-garamond",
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
      <body className={`${display.variable} ${body.variable} ${serif.variable}`}>
        <SmoothScroll />
        <GridLines />
        <Header />
        <SideNav />
        {children}
      </body>
    </html>
  );
}
