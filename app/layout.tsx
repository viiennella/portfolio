import type { Metadata } from "next";
import { Bodoni_Moda, DM_Mono, Inter_Tight } from "next/font/google";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { site } from "@/content";
import "./globals.css";

import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from '@vercel/analytics/next';

const bodoniModa = Bodoni_Moda({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-bodoni-moda",
});

const interTight = Inter_Tight({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-inter-tight",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-dm-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tevinwindsor.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: "Tevin Windsor, developer and problem-solver. Selected work, 2026.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: "Tevin Windsor, developer and problem-solver. Selected work, 2026.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: "Tevin Windsor, developer and problem-solver. Selected work, 2026.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.tagline,
  url: siteUrl,
  email: `mailto:${site.email}`,
  homeLocation: {
    "@type": "Place",
    name: site.location,
  },
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${interTight.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div aria-hidden="true" className="paper-grain" />
        <div id="main-content" className="flex-1 flex flex-col">
          {children}
          <SpeedInsights />
          <Analytics />

        </div>
        <MotionRoot />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
