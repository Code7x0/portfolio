import type { Metadata, Viewport } from "next";
import "./globals.css";
import ScrollProgress from "@/components/effects/ScrollProgress";

export const metadata: Metadata = {
  title: "Sonu Kumar — Websites, Business Systems & AI Workflows | Delhi, India",
  description:
    "I build high-quality websites and custom digital systems that help businesses operate smarter—from CRMs and dashboards to workflow automation, integrations, full-stack SaaS, and AI voice agents.",
  keywords: [
    "web developer delhi", "custom crm development", "business workflow automation",
    "next.js developer", "api integrations", "full-stack saas developer",
    "ai voice agents", "ai receptionist", "custom dashboards",
  ],
  authors:   [{ name: "Sonu Kumar", url: "https://github.com/Code7x0" }],
  creator:   "Sonu Kumar",
  robots:    { index: true, follow: true },
  openGraph: {
    type:        "website",
    locale:      "en_IN",
    siteName:    "Sonu Kumar — Portfolio",
    title:       "Sonu Kumar — Websites, Business Systems & AI Workflows",
    description: "Websites, business systems, and AI-powered workflows—built to solve real problems.",
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Sonu Kumar — Websites, Business Systems & AI Workflows",
    description: "Websites, business systems, and AI-powered workflows—built to solve real problems.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width:            "device-width",
  initialScale:     1,
  maximumScale:     5,
  themeColor:       "#151515",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
      </head>
      <body>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
