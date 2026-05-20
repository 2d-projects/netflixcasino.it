import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";
import siteData from "@/data/siteData";
import { faqItems } from "@/data/faqData";
import { orbitron } from "@/lib/fonts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://netflixcasino.it";

export const metadata: Metadata = {
  title: siteData.title,
  description: siteData.description,
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
    apple: siteData.brandLogoSrc,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteData.ogTitle,
    description: siteData.ogDescription,
    url: siteUrl,
    siteName: siteData.brandName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteData.ogTitle,
    description: siteData.ogDescription,
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteData.brandName,
    url: siteUrl,
    logo: `${siteUrl.replace(/\/$/, "")}${siteData.brandLogoSrc}`,
    sameAs: [],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <html lang="it">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable} antialiased`}
      >
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={faqJsonLd} />
        {children}
      </body>
    </html>
  );
}
