import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

export const metadata: Metadata = {
  title: "SPS Nexus Tech | Customer Support Outsourcing",
  description:
    "Human-led customer support, contact centre and back-office outsourcing for businesses. Explore services, industries, project planning and our delivery approach.",
  alternates: { canonical: "/customer-support-outsourcing" },
};

export default function Home() {
  permanentRedirect("/customer-support-outsourcing");
}
