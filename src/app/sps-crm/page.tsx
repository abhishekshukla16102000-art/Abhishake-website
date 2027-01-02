import type { Metadata } from "next";
import SpsCrmAdmin from "@/components/SpsCrmAdmin";

export const metadata: Metadata = {
  title: "SPS Nexus Tech CRM",
  description: "Private sales CRM workspace for SPS Nexus Tech.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function SpsCrmPage() {
  return <SpsCrmAdmin />;
}
