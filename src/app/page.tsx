import { redirect } from "next/navigation";

// The primary domain should lead with SPS Nexus Tech's current company offering,
// not the legacy personal-brand homepage.
export default function Home() {
  redirect("/customer-support-outsourcing");
}
