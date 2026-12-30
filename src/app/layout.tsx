import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPS Nexus Tech | Customer Support Outsourcing for USA, Canada & UK",
  description:
    "India-based, human-led customer support outsourcing for businesses in the USA, Canada and UK, alongside founder-led customer experience, operations and AI readiness consulting.",
  keywords: [
    "Abhishek Shukla",
    "customer support outsourcing USA",
    "customer support outsourcing Canada",
    "customer support outsourcing UK",
    "contact centre outsourcing",
    "customer experience consultant",
    "CX transformation",
    "AI adoption consulting",
    "operations improvement",
    "AI workplace productivity",
    "process improvement",
    "leadership and change management",
    "The Bridge You Become",
  ],
  authors: [{ name: "Abhishek Shukla" }],
  creator: "Abhishek Shukla",
  metadataBase: new URL("https://www.iabhishekshukla.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com",
    title: "SPS Nexus Tech | Customer Support Outsourcing for USA, Canada & UK",
    description:
      "Human-led customer support and back-office outsourcing from India for US, Canadian and UK businesses, with founder-led CX and operations consulting.",
    siteName: "iAbhishekShukla.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "SPS Nexus Tech | Human-led Customer Support and CX Consulting",
    description:
      "Human-led support operations for US, Canadian and UK businesses, plus practical consulting in customer experience, operations and AI readiness.",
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
              "@type": "Person",
              "@id": "https://www.iabhishekshukla.com/#person",
              name: "Abhishek Shukla",
              jobTitle: "Founder, Director & CEO of SPS Nexus Tech; Customer Experience and Operations Consultant",
              url: "https://www.iabhishekshukla.com",
              image: "https://www.iabhishekshukla.com/about_profile.jpg",
              email: "abhishek@iabhishekshukla.com",
              worksFor: {
                "@type": "Organization",
                "@id": "https://www.iabhishekshukla.com/customer-support-outsourcing#company",
                name: "SPS Nexus Tech",
                url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
              },
              knowsAbout: [
                "Customer experience management",
                "Contact centre operations",
                "BPO consulting and operations",
                "Customer support outsourcing",
                "AI adoption and readiness",
                "Business process improvement",
                "Operations and workforce management",
                "Data analytics and performance reporting",
                "Project leadership and business transformation",
                "Hiring support and recruitment frameworks",
                "Career strategy and job-search support",
                "Interview preparation and LinkedIn positioning",
                "Professional development and leadership growth",
                "Human-centred leadership",
              ],
              sameAs: [
                "https://www.linkedin.com/in/abhishek-shukla-cx",
                "https://x.com/Abhishek1610200",
                "https://www.instagram.com/cxai.leader?igsh=ZzUzMDNod3l3cTRq",
                "https://www.youtube.com/@CXAILeader",
              ],
              description:
                "Practical consulting in customer experience, AI adoption, operations improvement and human-centred leadership.",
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
