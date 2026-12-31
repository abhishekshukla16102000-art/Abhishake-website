import type { MetadataRoute } from "next";

const siteUrl = "https://www.iabhishekshukla.com";
const updatedAt = new Date("2026-12-31T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/customer-support-outsourcing`, lastModified: updatedAt },
    { url: `${siteUrl}/business`, lastModified: updatedAt },
    { url: `${siteUrl}/customer-experience-consulting`, lastModified: updatedAt },
    { url: `${siteUrl}/contact-centre-bpo-consulting`, lastModified: updatedAt },
    { url: `${siteUrl}/ai-readiness-consulting`, lastModified: updatedAt },
    { url: `${siteUrl}/insights`, lastModified: updatedAt },
    { url: `${siteUrl}/insights/ai-readiness-checklist`, lastModified: updatedAt },
    { url: `${siteUrl}/insights/contact-centre-kpis-before-ai`, lastModified: updatedAt },
  ];
}
