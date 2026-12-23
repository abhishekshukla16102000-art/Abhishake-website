import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SiteAssistant from "@/components/SiteAssistant";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Abhishek Shukla | Business, CX, AI & Career Consulting",
  description:
    "Business consulting in CX, AI, operations and analytics; career, job-search, interview and LinkedIn support; hiring guidance and SPS Nexus Tech outsourcing.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com/",
    title: "Abhishek Shukla | Business, CX, AI & Career Consulting",
    description:
      "Business consulting in CX, AI, operations and analytics; career, job-search, interview and LinkedIn support; hiring guidance and SPS Nexus Tech outsourcing.",
    siteName: "iAbhishekShukla.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Shukla | Business, CX, AI & Career Consulting",
    description:
      "Business consulting in CX, AI, operations and analytics; career, job-search, interview and LinkedIn support; hiring guidance and SPS Nexus Tech outsourcing.",
    creator: "@Abhishek1610200",
  },
};
import {
  Hero,
  CredibilityStrip,
  AudiencePathways,
  WhyItMatters,
  OrganizationSolutions,
  ProfessionalServices,
  TalentHiring,
  Methodology,
  AIPhilosophy,
  LeadershipArchitecture,
  CaseStudies,
  Testimonials,
  ResourceHub,
  PublishedBook,
  Insights,
  Credentials,
  Collaborations,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <section aria-labelledby="outsourcing-heading" className="bg-slate-950 px-6 py-12 text-white sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">SPS Nexus Tech · Outsourcing</p>
              <h2 id="outsourcing-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Customer Support Outsourcing Worldwide</h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-300">Explore a partner-led approach to customer support, contact centre operations and service quality. Requirements, delivery capacity and responsibilities are confirmed before any engagement.</p>
            </div>
            <a href="/customer-support-outsourcing" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200">Explore Outsourcing <span aria-hidden="true">→</span></a>
          </div>
        </section>
        <CredibilityStrip />
        <OrganizationSolutions />
        <Methodology />
        <CaseStudies />
        <AIPhilosophy />
        <AudiencePathways />
        <ProfessionalServices />
        <TalentHiring />
        <WhyItMatters />
        <LeadershipArchitecture />
        <Credentials />
        <ResourceHub />
        <PublishedBook />
        <Insights />
        <Collaborations />

        <section id="sps-nexus-tech" aria-labelledby="sps-company-heading" className="bg-slate-950 px-6 py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Corporate information</p>
              <h2 id="sps-company-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                SPS Nexus Tech Private Limited
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                An India-based BPO and customer operations company delivering human-led customer support, contact centre and back-office outsourcing services.
              </p>
              <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 text-sm sm:grid-cols-2">
                <p><span className="text-slate-400">CIN</span><br /><span className="mt-1 inline-block font-medium text-white">U82200DL2026PTC473526</span></p>
                <p><span className="text-slate-400">Incorporated</span><br /><span className="mt-1 inline-block font-medium text-white">21 December 2026</span></p>
                <p><span className="text-slate-400">Location</span><br /><span className="mt-1 inline-block font-medium text-white">New Delhi, Delhi</span></p>
                <p><span className="text-slate-400">Tagline</span><br /><span className="mt-1 inline-block font-medium text-white">Human Connections. Smarter Support. Stronger Businesses.</span></p>
              </div>
              <a
                href="https://companies.dubleu.co/company/sps-nexus-tech-private-limited-U82200DL2026PTC473526"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                View Company Profile <span aria-hidden="true">↗</span>
              </a>
            </article>

            <div className="flex flex-col justify-center gap-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Our leadership</p>
              <article className="h-48 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-4">
                <div className="flex h-full items-center gap-4">
                  <img
                    src="https://wmntszoaeernhtogiqal.supabase.co/storage/v1/object/public/company-media/U82200DL2026PTC473526/photo-846793b0dbab4497a02659c36a917ebe.webp"
                    alt="Abhishek Shukla, Founder, Managing Director and CEO of SPS Nexus Tech"
                    width={848}
                    height={1264}
                    loading="lazy"
                    className="h-40 w-28 shrink-0 rounded-xl border border-white/10 bg-white/[0.03] object-cover object-center"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">Abhishek Shukla</h3>
                    <p className="mt-1 text-sm font-medium text-cyan-200">Founder, Managing Director &amp; CEO</p>
                    <p className="mt-1 text-xs text-slate-400">SPS Nexus Tech Pvt. Ltd.</p>
                    <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-[13px]">
                      Leading company strategy, client partnerships and business development, with a focus on dependable, people-led customer operations.
                    </p>
                  </div>
                </div>
              </article>
              <article className="h-48 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-4">
                <div className="flex h-full items-center gap-4">
                  <img
                    src="https://wmntszoaeernhtogiqal.supabase.co/storage/v1/object/public/company-media/U82200DL2026PTC473526/photo-a0669ecee69741e197e90a9c3c43c366.webp"
                    alt="Abhay Shukla, Co-founder, Director and CHRO of SPS Nexus Tech"
                    width={848}
                    height={1264}
                    loading="lazy"
                    className="h-40 w-28 shrink-0 rounded-xl border border-white/10 bg-white/[0.03] object-cover object-center"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">Abhay Shukla</h3>
                    <p className="mt-1 text-sm font-medium text-cyan-200">Co-founder, Director &amp; CHRO</p>
                    <p className="mt-1 text-xs text-slate-400">SPS Nexus Tech Pvt. Ltd.</p>
                    <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-[13px]">
                      Leading people strategy, HR, talent development and a positive workplace culture.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SiteAssistant variant="general" />
    </>
  );
}
