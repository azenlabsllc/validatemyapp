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
  title: "ValidateMyApp — Validate Your App Idea Before You Build",
  description:
    "Get a deep research report on your app idea. Validate your iOS, Android, or Web app niche before spending time and money building it. AI-powered market analysis, competitor research & demand validation.",
  keywords: [
    "validate app idea",
    "app validation",
    "market research",
    "app idea validation",
    "startup validation",
    "niche validation",
    "competitor analysis",
    "app market research",
  ],
  openGraph: {
    title: "ValidateMyApp — Validate Your App Idea Before You Build",
    description:
      "Get a deep research report on your app idea. AI-powered market analysis, competitor research & demand validation.",
    url: "https://validatemyapp.com",
    siteName: "ValidateMyApp",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ValidateMyApp — Validate Your App Idea Before You Build",
    description:
      "Get a deep research report on your app idea. AI-powered market analysis, competitor research & demand validation.",
  },
  metadataBase: new URL("https://validatemyapp.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
