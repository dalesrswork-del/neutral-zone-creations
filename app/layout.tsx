import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Neutral Zone Creations | Personalized Boutique Gifts",
  description:
    "Boutique-style personalized gifts for sports moms, teachers, teams, holidays, and thoughtful everyday occasions.",
  keywords: [
    "Neutral Zone Creations",
    "personalized gifts",
    "boutique gifts",
    "sports mom gifts",
    "teacher gifts",
    "team gifts",
    "holiday gifts",
    "custom orders",
  ],
  icons: {
    icon: "/circle-logo.png",
    shortcut: "/circle-logo.png",
    apple: "/circle-logo.png",
  },
  openGraph: {
    title: "Neutral Zone Creations | Personalized Boutique Gifts",
    description:
      "Boutique-style personalized gifts for sports moms, teachers, teams, holidays, and thoughtful everyday occasions.",
    siteName: "Neutral Zone Creations",
    images: [
      {
        url: "/circle-logo.png",
        width: 1254,
        height: 1254,
        alt: "Neutral Zone Creations logo",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
