import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Customer Support Outsourcing from India | SPS Nexus Tech",
  description:
    "Human-led customer support outsourcing from India for US, UK and Canadian businesses. Explore inbound calls, email support, order enquiries and back-office operations.",
  alternates: { canonical: "/customer-support-outsourcing" },
};

export default function Home() {
  permanentRedirect("/customer-support-outsourcing");
}
