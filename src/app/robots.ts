import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/sps-outreach-admin"],
      },
    ],
    sitemap: "https://www.iabhishekshukla.com/sitemap.xml",
  };
}
