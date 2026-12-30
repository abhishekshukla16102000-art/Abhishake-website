import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config";
import SpsBpoEnquiryForm from "@/components/SpsBpoEnquiryForm";
import SpsFaqAccordion from "@/components/SpsFaqAccordion";
import SiteAssistant from "@/components/SiteAssistant";
import { Credentials } from "@/components/sections/Credentials";
import { ArrowRight, CheckCircle2, Headset, PhoneCall, Users, ClipboardCheck, Mail, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Call Centre & Customer Support Outsourcing | SPS Nexus Tech",
  description:
    "Explore human-led call centre and BPO support with SPS Nexus Tech. Inbound and outbound calling, customer queries, order support and back-office services, scoped to your project.",
  alternates: { canonical: "/customer-support-outsourcing" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    title: "Call Centre & Customer Support Outsourcing | SPS Nexus Tech",
    description:
      "Discuss project-based, human-led customer support, inbound and outbound calling, order support and back-office operations with SPS Nexus Tech.",
    siteName: "SPS Nexus Tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Call Centre & Customer Support Outsourcing | SPS Nexus Tech",
    description:
      "Human-led customer support, inbound and outbound calling, order support and project-based BPO operations.",
    creator: "@Abhishek1610200",
  },
};

const services = [
  {
    icon: PhoneCall,
    title: "Inbound call handling",
    text: "Customer enquiries, product or service questions, appointment requests, and agreed call-routing or escalation workflows.",
  },
  {
    icon: Headset,
    title: "Outbound calling",
    text: "Customer follow-ups, lead qualification, appointment confirmation, feedback calls, and other clearly scoped calling campaigns.",
  },
  {
    icon: Mail,
    title: "Customer query support",
    text: "Email and other agreed customer communication queues, with response guidelines, escalation rules, and quality checks defined in advance.",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce and order support",
    text: "Order-status questions, delivery updates, returns and exchange enquiries, and customer follow-ups based on your policies.",
  },
  {
    icon: ClipboardCheck,
    title: "Back-office operations",
    text: "Project-defined administrative tasks, data entry, documentation, verification, and routine process support.",
  },
  {
    icon: Users,
    title: "Project-based team setup",
    text: "Recruitment, role-specific training, supervision planning, and delivery preparation based on the agreed contract and workload.",
  },
];

const deliverySteps = [
  {
    title: "1. Share your requirement",
    text: "Tell us about your business, customer type, channels, expected volumes, working hours, languages, and target start date.",
  },
  {
    title: "2. Confirm scope and feasibility",
    text: "We review the workload, staffing profile, training needs, systems, quality expectations, data handling, and commercial fit before making a commitment.",
  },
  {
    title: "3. Agree the contract and plan",
    text: "Both sides confirm pricing, responsibilities, service measures, escalation paths, reporting, security requirements, and launch milestones in writing.",
  },
  {
    title: "4. Prepare the project team",
    text: "After the contract is signed, project-specific recruitment and training can be arranged against the approved requirements and agreed start plan.",
  },
];

const faqs = [
  {
    question: "What customer support services can SPS Nexus Tech discuss?",
    answer:
      "We can assess inbound and outbound calling, customer query handling, e-commerce and order support, email support, appointment follow-ups, and project-defined back-office work.",
  },
  {
    question: "Do you already have a large, ready-to-deploy team?",
    answer:
      "Staffing is planned around each signed project. Once the scope, commercial terms, and requirements are agreed in a contract, project-specific recruitment and training can be arranged. Team size and start dates are confirmed before launch.",
  },
  {
    question: "Can you support businesses outside India?",
    answer:
      "We are open to discussing international projects. Country, time-zone coverage, language needs, data-protection obligations, systems access, and commercial feasibility must be reviewed before confirming delivery.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Pricing depends on the work type, expected volume, staffing profile, operating hours, training, systems, quality requirements, and contract duration. A proposal is prepared after the requirement is understood.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send a short brief with your company details, service requirement, expected workload, and target start date. We can then arrange an introductory discussion and assess fit.",
  },
];

export default function CustomerSupportOutsourcingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8 sm:py-5">
          <Link href="/" className="inline-flex items-center" aria-label="SPS Nexus Tech home">
            <img
              src="/sps-nexus-tech-pvt-ltd-logo.svg"
              alt="SPS Nexus Tech Pvt Ltd"
              className="block h-auto w-[min(68vw,240px)] max-w-full object-contain sm:w-[220px]"
            />
          </Link>
          <a
            href="#project-enquiry"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Discuss a project <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-300">
            SPS NEXUS TECH PRIVATE LIMITED · INDIA DELIVERY FOR USA, CANADA & UK
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Human-led call centre and customer support outsourcing
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Looking for support with customer calls, follow-ups, service enquiries, or day-to-day operations? SPS Nexus Tech provides human-led customer support outsourcing discussions for businesses in the United States, Canada and the United Kingdom. We shape delivery around your workload, customer journey, service hours and quality expectations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#project-enquiry"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Request a project discussion <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Explore support services
            </a>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-slate-400">
            Start with a scoped 10–20 seat pilot discussion. Team size, coverage, pricing and launch dates are confirmed only after feasibility, recruitment, training and operational-readiness checks.
          </p>
        </div>
      </section>

      <section id="services" className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">
              Customer support and BPO services
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Practical support for the work your customers need done
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Start with one defined process or a wider customer-support requirement. The final scope is agreed around your volumes, customer journey, systems, and service expectations.
            </p>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="rounded-2xl border border-slate-200 p-6 transition hover:border-sky-300 hover:shadow-sm">
                  <Icon className="text-sky-700" size={25} aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-semibold text-slate-950">{service.title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">{service.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">
              Clear scope. Planned delivery.
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              How a project moves from enquiry to launch
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              We first understand what needs to be handled, then confirm whether the people, process, systems, and commercial model can support it.
            </p>
          </div>
          <div className="space-y-4">
            {deliverySteps.map((step) => (
              <article key={step.title} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-sky-700" size={21} aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{step.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">
              Built around your requirement
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              What we need to prepare a useful proposal
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              A short project brief helps us understand whether the requirement is a fit and what a realistic delivery plan should include.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "The service you want to outsource and the customer types involved",
              "Estimated calls, emails, cases, or records per day or month",
              "Required operating hours, time zone, languages, and coverage days",
              "Existing scripts, SOPs, knowledge resources, and escalation rules",
              "CRM, telephony, ticketing, and other systems the team must use",
              "Quality measures, reporting needs, data controls, and target launch date",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-xl border border-slate-200 p-4">
                <CheckCircle2 className="mt-0.5 shrink-0 text-sky-700" size={20} aria-hidden="true" />
                <span className="leading-6 text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Markets we are building to serve</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">Customer support for businesses in the USA, Canada and UK.</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">Our India-based delivery model is designed for conversations and operational workflows serving customers in North America and the United Kingdom. Coverage windows, language needs, data-protection obligations and systems access are assessed for each project before any service commitment.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["United States", "Customer support aligned to agreed US time zones and customer expectations."],
              ["Canada", "Service coverage and language requirements confirmed for each Canadian project."],
              ["United Kingdom", "Customer conversations and back-office workflows planned around agreed UK coverage."],
            ].map(([name, detail]) => (
              <article key={name} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-950">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-slate-500">International delivery is subject to project-specific feasibility, applicable legal and data requirements, staffing and signed commercial terms.</p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">A focused starting point</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Explore a 10–20 seat pilot.</h2>
            <p className="mt-4 leading-7 text-slate-600">A pilot is a starting point for discovery, not a promise of ready capacity. We review expected volumes, channels, service hours, language, training, systems and quality expectations before confirming a workable team and launch plan.</p>
          </div>
          <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-lg font-semibold">What the pilot discussion covers</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>• Proposed 10–20 seat scope and role profile</li>
              <li>• Customer channels, volumes and coverage hours</li>
              <li>• Recruitment, training and process familiarisation</li>
              <li>• Quality scorecards, escalation and reporting</li>
              <li>• Commercial terms, data handling and launch readiness</li>
            </ul>
            <a href="#project-enquiry" className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Discuss a pilot <ArrowRight size={15} aria-hidden="true" /></a>
          </article>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Industries and workflows</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">Support shaped around your customers and operations.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["E-commerce & DTC", "Order status, delivery updates, returns and post-purchase care."],
              ["Logistics & delivery", "Shipment enquiries, delivery coordination and status updates."],
              ["Travel & hospitality", "Booking enquiries, reservation support and itinerary questions."],
              ["Home & field services", "Appointment coordination, service enquiries and scheduling."],
              ["Education & training", "Learner enquiries, course information and enrolment follow-ups."],
              ["Online services", "Customer queries, account guidance and routine back-office workflows."],
            ].map(([name, detail]) => (
              <article key={name} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-950">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Business consulting</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Practical CX, operations and AI consulting alongside outsourcing.</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">For organisations that need guidance before, alongside or independently of an outsourcing engagement, Abhishek offers focused consulting in customer experience improvement, contact-centre operations, workflow and process improvement, workforce management, MIS and performance reporting, and practical AI adoption. Recommendations begin with the business problem and remain people-centred.</p>
          </div>
          <a href="/business" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-sky-500 hover:text-sky-700">Explore consulting <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </section>

      <SpsFaqAccordion />

      <section className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SpsBpoEnquiryForm />
        </div>
      </section>

      <section id="founder-credentials" aria-label="Founder professional credentials" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Founder profile</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Professional credentials and industry recognition</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">Selected certifications and professional recognitions belonging to Abhishek Shukla, Founder, Director & CEO. These are personal credentials, not company certifications.</p>
        </div>
        <Credentials />
      </section>

      <section id="sps-company-profile" aria-labelledby="sps-company-heading" className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Corporate information</p>
            <h2 id="sps-company-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              SPS Nexus Tech Private Limited
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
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
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
            >
              View Company Profile <span aria-hidden="true">↗</span>
            </a>
          </article>

          <div className="flex flex-col justify-center gap-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Our leadership</p>
            <article className="h-48 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-4">
              <div className="flex h-full items-center gap-4">
                <img
                  src="/images/abhishek-shukla-leadership-full.webp"
                  alt="Abhishek Shukla, Founder, Director and CEO of SPS Nexus Tech"
                  width={384}
                  height={426}
                  loading="lazy"
                  className="h-40 w-36 shrink-0 rounded-xl border border-white/10 bg-white/[0.03] object-contain object-center"
                />
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">Abhishek Shukla</h3>
                  <p className="mt-1 text-sm font-medium text-sky-200">Founder, Director &amp; CEO</p>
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
                  alt="Abhay Shukla, Co-Founder, Director and CHRO of SPS Nexus Tech"
                  width={848}
                  height={1264}
                  loading="lazy"
                  className="h-40 w-36 shrink-0 rounded-xl border border-white/10 bg-white/[0.03] object-cover object-center"
                />
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">Abhay Shukla</h3>
                  <p className="mt-1 text-sm font-medium text-sky-200">Co-Founder, Director &amp; CHRO</p>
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

      <footer className="border-t border-slate-200 px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2">
              <img
                src="/sps-nexus-tech-pvt-ltd-logo.svg"
                alt="SPS Nexus Tech Pvt Ltd"
                className="block h-auto w-[210px] max-w-full object-contain"
              />
              <p className="text-sm text-slate-500">© {new Date().getFullYear()} SPS Nexus Tech Pvt. Ltd.</p>
            </div>
            <nav aria-label="Company links" className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
              <Link href="/privacy" className="hover:text-slate-950">Privacy</Link>
              <Link href="/business" className="hover:text-slate-950">Business consulting</Link>
              <a href="mailto:abhishek@iabhishekshukla.com" className="hover:text-slate-950">Contact</a>
            </nav>
          </div>
          <div className="mt-6 border-t border-slate-200 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Connect with Abhishek</p>
            <nav aria-label="Founder social and professional profiles" className="mt-3 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-slate-700">
              <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-sky-700">LinkedIn</a>
              <a href={siteConfig.social.twitter} target="_blank" rel="noreferrer" className="hover:text-sky-700">X</a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="hover:text-sky-700">Instagram</a>
              <a href={siteConfig.social.thinkers360} target="_blank" rel="noreferrer" className="hover:text-sky-700">Thinkers360</a>
              <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" className="hover:text-sky-700">YouTube</a>
              <a href={siteConfig.social.topmate} target="_blank" rel="noreferrer" className="hover:text-sky-700">Topmate</a>
              <a href={siteConfig.book.link} target="_blank" rel="noreferrer" className="hover:text-sky-700">The Bridge You Become · Book</a>
            </nav>
          </div>
        </div>
      </footer>
      <SiteAssistant variant="sps" />
    </main>
  );
}
