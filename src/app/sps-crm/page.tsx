import type { Metadata } from "next";
import SpsCrm from "@/components/SpsCrm";

export const metadata: Metadata = {
  title: "Nexus CRM | SPS Nexus Tech",
  robots: { index: false, follow: false, noarchive: true },
};

export const dynamic = "force-dynamic";

export default function SpsCrmPage() {
  return <SpsCrm />;
}
