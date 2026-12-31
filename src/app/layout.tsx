import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.iabhishekshukla.com"),
  applicationName: "SPS Nexus Tech",
  title: "Customer Support Outsourcing from India | SPS Nexus Tech",
  description:
    "Human-led customer support outsourcing from India for US, UK and Canadian businesses. Explore inbound calls, email support, order enquiries and back-office operations.",
  authors: [{ name: "SPS Nexus Tech Private Limited" }],
  creator: "SPS Nexus Tech Private Limited",
  publisher: "SPS Nexus Tech Private Limited",
  referrer: "origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    title: "Customer Support Outsourcing from India | SPS Nexus Tech",
    description:
      "Human-led customer support and project-defined back-office operations for businesses in the United States, United Kingdom and Canada.",
    siteName: "SPS Nexus Tech",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SPS Nexus Tech — human-led customer support outsourcing from India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Support Outsourcing from India | SPS Nexus Tech",
    description:
      "Human-led customer support and back-office operations for businesses in the USA, UK and Canada.",
    creator: "@Abhishek1610200",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.iabhishekshukla.com/#organization",
                  name: "SPS Nexus Tech Private Limited",
                  legalName: "SPS NEXUS TECH PRIVATE LIMITED",
                  url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
                  logo: "https://www.iabhishekshukla.com/sps-nexus-symbol.svg",
                  description: "India-based provider of human-led customer support, contact centre and project-defined back-office outsourcing services.",
                  foundingDate: "2026-12-21",
                  email: "sales@iabhishekshukla.com",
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
                  contactPoint: [{
                    "@type": "ContactPoint",
                    contactType: "business enquiries",
                    email: "sales@iabhishekshukla.com",
                    availableLanguage: ["English"],
                  }],
                  founder: { "@id": "https://www.iabhishekshukla.com/#founder" },
                  sameAs: ["https://companies.dubleu.co/company/sps-nexus-tech-private-limited-U82200DL2026PTC473526"],
                },
                {
                  "@type": "Person",
                  "@id": "https://www.iabhishekshukla.com/#founder",
                  name: "Abhishek Shukla",
                  jobTitle: "Founder, Director & CEO",
                  url: "https://www.iabhishekshukla.com/business",
                  worksFor: { "@id": "https://www.iabhishekshukla.com/#organization" },
                  sameAs: ["https://www.linkedin.com/in/abhishek-shukla-cx"],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.iabhishekshukla.com/#website",
                  url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
                  name: "SPS Nexus Tech",
                  alternateName: ["SPS Nexus Tech Private Limited"],
                  publisher: { "@id": "https://www.iabhishekshukla.com/#organization" },
                  inLanguage: "en",
                },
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
