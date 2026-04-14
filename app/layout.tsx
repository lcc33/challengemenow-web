import type { Metadata, Viewport } from "next";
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

// ─── SEO METADATA ─────────────────────────────────────────────────────────────
const APP_URL = "https://challengemenow.xyz"; // 🔁 update to your real domain
const APP_NAME = "ChallengeMeNow";
const APP_TITLE = "ChallengeMeNow — Prove What You Actually Know";
const APP_DESCRIPTION =
  "A skill-assessment platform that challenges you with timed tests, scores your performance, and identifies your weak areas. Pick a skill, set a difficulty, beat the clock.";

export const metadata: Metadata = {
  // ── Core ──────────────────────────────────────────────────────────────────
  metadataBase: new URL(APP_URL),
  title: {
    default: APP_TITLE,
    template: `%s | ${APP_NAME}`,   // e.g. "Pricing | ChallengeMeNow"
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  keywords: [
    "skill assessment",
    "coding challenge",
    "developer quiz",
    "programming test",
    "timed challenge",
    "python quiz",
    "react quiz",
    "javascript test",
    "challenge as a service",
    "technical assessment",
    "developer skills",
  ],
  authors: [{ name: APP_NAME, url: APP_URL }],
  creator: APP_NAME,
  publisher: APP_NAME,

  // ── Canonical & Robots ────────────────────────────────────────────────────
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph (Facebook, LinkedIn, WhatsApp previews) ────────────────────
  openGraph: {
    type: "website",
    locale: "en_US",
    url: APP_URL,
    siteName: APP_NAME,
    title: APP_TITLE,
    description: APP_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",   // 🔁 add a 1200×630 image to /public/og-image.png
        width: 1200,
        height: 630,
        alt: "ChallengeMeNow — Prove What You Actually Know",
      },
    ],
  },

  // ── Twitter / X Card ──────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: APP_TITLE,
    description: APP_DESCRIPTION,
    site: "@challengemenow",     // 🔁 update to your real X handle
    creator: "@challengemenow",
    images: ["/og-image.png"],
  },

  // ── PWA / Icons ───────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",

  // ── Verification (add when ready) ─────────────────────────────────────────
  // verification: {
  //   google: "YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN",
  // },
};

// ── Viewport (separate export as required by Next.js 14+) ─────────────────────
export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// ─── LAYOUT ───────────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}