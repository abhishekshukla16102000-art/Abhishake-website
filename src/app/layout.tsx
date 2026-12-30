import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPS Nexus Tech Private Limited | Customer Support Outsourcing",
  description:
    "Human-led customer support, contact centre and back-office outsourcing from India for businesses in the USA, Canada and UK. Scope, coverage, quality and launch readiness are agreed before delivery.",
  keywords: [
    "SPS Nexus Tech Private Limited",
    "customer support outsourcing India",
    "call centre outsourcing USA",
    "customer service outsourcing Canada",
    "contact centre outsourcing UK",
    "e-commerce customer support",
    "inbound call handling",
    "email and query support",
    "back-office operations",
  ],
  authors: [{ name: "SPS Nexus Tech Private Limited" }],
  creator: "SPS Nexus Tech Private Limited",
  metadataBase: new URL("https://www.iabhishekshukla.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    title: "SPS Nexus Tech Private Limited | Customer Support Outsourcing",
    description:
      "Human-led customer support and back-office outsourcing from India for businesses in the United States, Canada and United Kingdom.",
    siteName: "SPS Nexus Tech Private Limited",
  },
  twitter: {
    card: "summary_large_image",
    title: "SPS Nexus Tech | Customer Support Outsourcing",
    description:
      "People-led customer support and back-office services for US, Canadian and UK businesses.",
    creator: "@Abhishek1610200",
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { Analytics } from "@vercel/analytics/react";
import ScrollToTop from "@/components/ScrollToTop";
import { ServiceModal } from "@/components/ServiceModal";
import { Suspense } from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.iabhishekshukla.com/#organization",
              name: "SPS Nexus Tech Private Limited",
              legalName: "SPS NEXUS TECH PRIVATE LIMITED",
              url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
              logo: "https://www.iabhishekshukla.com/sps-nexus-symbol.svg",
              description:
                "India-based provider of human-led customer support, contact centre and project-defined back-office outsourcing services.",
              foundingDate: "2026-12-21",
              email: "abhishek@iabhishekshukla.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "New Delhi",
                addressRegion: "Delhi",
                addressCountry: "IN",
              },
              areaServed: [
                { "@type": "Country", name: "United States" },
                { "@type": "Country", name: "Canada" },
                { "@type": "Country", name: "United Kingdom" },
              ],
              founder: {
                "@type": "Person",
                name: "Abhishek Shukla",
                jobTitle: "Founder, Director & CEO",
                sameAs: ["https://www.linkedin.com/in/abhishek-shukla-cx"],
              },
              sameAs: [
                "https://companies.dubleu.co/company/sps-nexus-tech-private-limited-U82200DL2026PTC473526",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 transition-colors duration-300">
        {children}
        <ScrollToTop />
        <Suspense fallback={null}>
          <ServiceModal />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
