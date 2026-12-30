import type { Metadata } from "next";
import SpsBpoEnquiryForm from "@/components/SpsBpoEnquiryForm";
import SpsFaqAccordion from "@/components/SpsFaqAccordion";
import SpsBpoNavigation from "@/components/SpsBpoNavigation";
import SiteAssistant from "@/components/SiteAssistant";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Clock3,
  ClipboardCheck,
  Headphones,
  Mail,
  MapPin,
  MessageSquareText,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Users,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Customer Support Outsourcing for USA, Canada & UK | SPS Nexus Tech",
  description:
    "India-based, human-led customer support outsourcing for businesses in the USA, Canada and UK. Explore inbound calls, email support, e-commerce customer care and project-defined back-office operations.",
  alternates: { canonical: "/customer-support-outsourcing" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    title: "Customer Support Outsourcing for USA, Canada & UK | SPS Nexus Tech",
    description:
      "Human-led customer support, contact centre and back-office services from India for businesses in the United States, Canada and United Kingdom.",
    siteName: "SPS Nexus Tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Support Outsourcing for USA, Canada & UK | SPS Nexus Tech",
    description:
      "People-led support operations for US, Canadian and UK businesses, with service scope, time-zone coverage and launch readiness agreed before delivery.",
  },
};

const serviceGroups = [
  {
    kicker: "01 / Customer conversations",
    title: "Be there when your customers need you.",
    intro:
      "Support your customer-facing teams with clear, consistent communication across the channels your customers already use.",
    services: [
      ["Inbound call handling", "Product and service enquiries, appointment requests and agreed call-routing workflows."],
      ["Outbound follow-ups", "Appointment confirmations, customer follow-ups, feedback calls and defined campaigns."],
      ["Email & query support", "Customer email and ticket queues supported by agreed response guidance and escalation rules."],
    ],
  },
  {
    kicker: "02 / Operational support",
    title: "Keep the work behind the experience moving.",
    intro:
      "Bring routine operational tasks into a documented workflow, with responsibilities and quality expectations agreed upfront.",
    services: [
      ["E-commerce & order support", "Order status, delivery updates, returns, exchanges and post-purchase enquiries."],
      ["Back-office operations", "Project-defined data entry, documentation, verification and administrative process support."],
      ["Project-based team setup", "Role definition, recruitment planning, process familiarisation and training preparation."],
    ],
  },
];

const industries = [
  {
    title: "E-commerce & DTC",
    description: "Order questions, delivery updates, returns and post-purchase care.",
    icon: ShoppingBag,
  },
  {
    title: "Logistics & delivery",
    description: "Shipment enquiries, delivery coordination and status updates.",
    icon: Workflow,
  },
  {
    title: "Travel & hospitality",
    description: "Booking enquiries, reservation support and itinerary questions.",
    icon: Clock3,
  },
  {
    title: "Home & field services",
    description: "Appointment coordination, service enquiries and scheduling updates.",
    icon: Building2,
  },
  {
    title: "Education & training",
    description: "Learner enquiries, course information and enrolment follow-ups.",
    icon: MessageSquareText,
  },
];

const buyerJourney = [
  {
    number: "01",
    title: "Recognise the need",
    text: "Growing contact volumes, longer service hours, seasonal demand, new channels or a service gap can signal that it is time to review support.",
  },
  {
    number: "02",
    title: "Build a shortlist",
    text: "Compare providers on relevant service fit, clarity of scope, communication, operating approach and the questions they can answer directly.",
  },
  {
    number: "03",
    title: "Complete due diligence",
    text: "Review team capability, training, quality checks, escalation, access controls and data handling. Ask for evidence that matches your own requirements.",
  },
  {
    number: "04",
    title: "Run a measured pilot",
    text: "Start with a contained process, agree success measures and reporting in advance, then review quality, volumes and exceptions together.",
  },
  {
    number: "05",
    title: "Scale with evidence",
    text: "Expand seats, hours or processes only when pilot results, workload, capacity and operational readiness support the next step.",
  },
];

const pilotChecks = [
  "Expected calls, emails, cases or records",
  "Required service hours and time zones",
  "Role profiles, language and training needs",
  "Scripts, SOPs and escalation requirements",
  "Systems, access and data-handling expectations",
  "Quality measures and reporting cadence",
];

const pilotOutputs = [
  { title: "Written service scope", text: "Channels, tasks, service boundaries and escalation exclusions." },
  { title: "Proposed coverage model", text: "Seat range, operating hours, time zones and ramp-up assumptions." },
  { title: "Quality & reporting plan", text: "Scorecard, review cadence, exception handling and ownership." },
  { title: "Commercial & readiness summary", text: "Pricing assumptions, dependencies and launch-readiness checks." },
];

const deliverySteps = [
  { number: "01", title: "Discover", text: "Map customer intents, channels, workload, service hours and the outcomes that matter.", deliverable: "Output: a written discovery brief" },
  { number: "02", title: "Design", text: "Agree service boundaries, proposed staffing, coverage, quality measures and escalation.", deliverable: "Output: a scoped operating model and proposal" },
  { number: "03", title: "Prepare", text: "Plan recruitment, training, SOPs, systems access and the checks needed before go-live.", deliverable: "Output: a launch-readiness plan with owners" },
  { number: "04", title: "Launch & review", text: "Start only after both sides sign off, then review early quality, volumes and exceptions.", deliverable: "Output: an agreed review and reporting rhythm" },
];

const operatingPrinciples = [
  {
    title: "A process people can follow",
    text: "Workflows, scripts, knowledge resources and escalation paths are documented before delivery.",
  },
  {
    title: "Quality with clear ownership",
    text: "Scorecards, review methods, calibration and corrective actions are agreed with the client.",
  },
  {
    title: "Visibility that supports decisions",
    text: "Reporting measures, review frequency and decision owners are defined in the operating plan.",
  },
];

const faqs = [
  {
    question: "Which services can SPS Nexus Tech discuss?",
    answer:
      "We can assess inbound and outbound calling, customer email and query handling, e-commerce and order support, appointment follow-ups, and project-defined back-office work. The final scope depends on your workflow and requirements.",
  },
  {
    question: "Do you have a ready-to-deploy team today?",
    answer:
      "Team mobilisation is project-specific. We do not represent that a large ready-to-deploy team is already in place. After scope, commercial terms and requirements are agreed, recruitment and training can be planned. Team size and start dates are confirmed only after feasibility and readiness checks.",
  },
  {
    question: "Can you work with businesses in the USA, Canada and UK?",
    answer:
      "We welcome project enquiries from businesses in the United States, Canada and United Kingdom. Required time-zone overlap, language needs, systems access, privacy obligations and commercial feasibility are reviewed before any delivery model is confirmed.",
  },
  {
    question: "Can we start with a 10 to 20 seat pilot?",
    answer:
      "A 10 to 20 seat pilot can be discussed. The practical team size, recruitment plan, operating hours and launch timeline depend on the workload, role profile and feasibility review. A pilot is not confirmed until the delivery plan is agreed in writing.",
  },
  {
    question: "How is project pricing decided?",
    answer:
      "Pricing depends on the work type, expected volume, staffing profile, operating hours, training, systems, quality requirements and contract duration. A proposal is prepared after the requirement is understood.",
  },
  {
    question: "What should I include in my first enquiry?",
    answer:
      "A short summary of your company, the service you want to outsource, expected calls or cases, required working hours and your preferred start window is enough. Do not send customer personal data, passwords or live system credentials in an initial enquiry.",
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

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.iabhishekshukla.com/customer-support-outsourcing#organization",
    name: "SPS Nexus Tech Private Limited",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    description: "India-based provider of human-led customer support, contact centre and back-office outsourcing services for businesses in the USA, Canada and UK.",
    foundingDate: "2026-12-21",
    email: "abhishek@iabhishekshukla.com",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Corporate Identity Number",
      value: "U82200DL2026PTC473526"
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN"
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "United Kingdom" }
    ],
    founder: {
      "@type": "Person",
      name: "Abhishek Shukla",
      jobTitle: "Founder, Director & CEO"
    },
    sameAs: [
      "https://companies.dubleu.co/company/sps-nexus-tech-private-limited-U82200DL2026PTC473526"
    ]
  };

  return (
    <main className="min-h-screen bg-[#fbfcfa] text-[#14283f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <SpsBpoNavigation />

      <section className="relative overflow-hidden bg-[#f1f6f3]">
        <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[#d8eee8]/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-20">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">
              <span className="h-2 w-2 rounded-full bg-[#a8d544]" />
              People-led CX delivery · India for US, Canada & UK businesses
            </p>
            <h1 className="mt-6 max-w-3xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.055em] text-[#10243b] sm:text-5xl lg:text-[3.9rem]">
              Customer support that feels like{" "}
              <span className="text-[#087f91]">part of your team.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#536477] sm:text-lg">
              India-based, human-led support for businesses in the United States, Canada and United Kingdom. We shape customer conversations and back-office workflows around your service hours, customer journey and operating requirements, rather than a one-size-fits-all package.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#project-enquiry"
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-[#09213e] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(9,33,62,0.16)] transition hover:-translate-y-0.5 hover:bg-[#12395f]"
              >
                Plan a support pilot <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#087f91] transition hover:text-[#075b67]"
              >
                Explore our capabilities <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#d9e4df] pt-6 text-sm font-medium text-[#536477]">
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-[#7fa92a]" /> Founder-led discovery</span>
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-[#7fa92a]" /> Written scope before mobilisation</span>
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-[#7fa92a]" /> Quality expectations agreed upfront</span>
            </div>
            <p className="mt-4 text-xs leading-5 text-[#718092]">
              Begin with a scoped 10 to 20 seat pilot discussion. Team size, start date and coverage are confirmed only after feasibility and readiness checks.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[38rem] lg:justify-self-end">
            <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-[2rem] bg-[#a8d544]/70" />
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-[#087f91]/20" />
            <div className="relative overflow-hidden rounded-[2rem] bg-[#d7e3df] shadow-[0_28px_70px_rgba(20,40,63,0.16)]">
              <img
                src="https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?auto=format&fit=crop&w=1800&q=85"
                alt="Illustrative customer support representative working with a headset in a modern office"
                width={1800}
                height={2200}
                fetchPriority="high"
                className="h-[27rem] w-full object-cover object-center sm:h-[34rem] lg:h-[37rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081d35]/75 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#17324a] shadow-lg backdrop-blur">
                India-based · US, Canada & UK projects
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-8 sm:right-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c9ee8c]">The human difference</p>
                <p className="mt-2 max-w-sm text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">
                  Thoughtful people. Clear processes. Better customer moments.
                </p>
                <p className="mt-3 text-xs text-white/70">Illustrative workplace image · Vagaro / Unsplash</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Our approach" className="border-y border-[#e2eae5] bg-white">
        <div className="mx-auto grid max-w-7xl gap-0 px-5 sm:px-8 md:grid-cols-3">
          <div className="flex items-center gap-4 border-b border-[#e7ede9] py-6 md:border-b-0 md:border-r md:py-7 md:pr-8">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#edf7f5] text-[#087f91]"><Users size={20} /></span>
            <div><p className="font-semibold text-[#14283f]">Founder-led discovery</p><p className="mt-1 text-sm text-[#718092]">Direct discussion about your customers, workflows and outcomes.</p></div>
          </div>
          <div className="flex items-center gap-4 border-b border-[#e7ede9] py-6 md:border-b-0 md:border-r md:px-8 md:py-7">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f2f7e8] text-[#668b1d]"><ClipboardCheck size={20} /></span>
            <div><p className="font-semibold text-[#14283f]">Written scope before launch</p><p className="mt-1 text-sm text-[#718092]">Roles, hours, service boundaries and responsibilities set out clearly.</p></div>
          </div>
          <div className="flex items-center gap-4 py-6 md:pl-8 md:py-7">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eff2f8] text-[#385477]"><ShieldCheck size={20} /></span>
            <div><p className="font-semibold text-[#14283f]">Quality and visibility</p><p className="mt-1 text-sm text-[#718092]">Scorecards, escalation paths and reporting cadence agreed together.</p></div>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">What we do</p>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl lg:text-[3.1rem]">
                Support that fits the way your business works.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-[#5e6e80] lg:justify-self-end">
              From customer conversations to the operational work behind them, we start with your workflow, rather than a pre-packed service bundle. Together, we define what should be handled, how it should be handled and when to escalate.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {serviceGroups.map((group, groupIndex) => (
              <article
                key={group.kicker}
                className={groupIndex === 0
                  ? "rounded-[1.8rem] bg-[#09213e] p-7 text-white sm:p-9"
                  : "rounded-[1.8rem] border border-[#dfe8e3] bg-white p-7 shadow-[0_12px_40px_rgba(20,40,63,0.04)] sm:p-9"}
              >
                <p className={groupIndex === 0 ? "text-xs font-bold uppercase tracking-[0.17em] text-[#b7e66a]" : "text-xs font-bold uppercase tracking-[0.17em] text-[#087f91]"}>{group.kicker}</p>
                <h3 className={groupIndex === 0 ? "mt-5 max-w-md text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-3xl" : "mt-5 max-w-md text-2xl font-semibold leading-tight tracking-[-0.035em] text-[#10243b] sm:text-3xl"}>{group.title}</h3>
                <p className={groupIndex === 0 ? "mt-4 max-w-lg text-sm leading-7 text-slate-300" : "mt-4 max-w-lg text-sm leading-7 text-[#667789]"}>{group.intro}</p>
                <div className={groupIndex === 0 ? "mt-8 divide-y divide-white/12" : "mt-8 divide-y divide-[#e7ede9]"}>
                  {group.services.map(([name, description], index) => (
                    <div key={name} className="grid gap-2 py-5 sm:grid-cols-[2.1rem_1fr] sm:gap-4">
                      <span className={groupIndex === 0 ? "pt-0.5 text-xs font-bold tracking-[0.15em] text-[#a8d544]" : "pt-0.5 text-xs font-bold tracking-[0.15em] text-[#087f91]"}>0{index + 1}</span>
                      <div>
                        <h4 className={groupIndex === 0 ? "font-semibold text-white" : "font-semibold text-[#14283f]"}>{name}</h4>
                        <p className={groupIndex === 0 ? "mt-1.5 text-sm leading-6 text-slate-300" : "mt-1.5 text-sm leading-6 text-[#667789]"}>{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="scroll-mt-28 border-y border-[#e2eae5] bg-[#f2f6f3] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">Who we can support</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">
              Built around the realities of your industry.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#667789]">
              We welcome enquiries from businesses with customer journeys that benefit from reliable communication and well-managed routine operations.
            </p>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <article key={industry.title} className={"flex gap-4 border-[#d8e3dd] py-5 " + (index < 3 ? "border-b" : "border-b-0")}>
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#087f91] shadow-sm"><Icon size={19} /></span>
                  <div>
                    <h3 className="font-semibold text-[#14283f]">{industry.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#667789]">{industry.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="buyer-journey" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">A buyer's guide</p>
              <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">
                How to evaluate an outsourcing partner.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-[#667789] lg:justify-self-end">
              Choosing a support partner is a business decision, not just a rate comparison. Use these steps to define the requirement, check delivery readiness and decide what should happen before a project scales.
            </p>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {buyerJourney.map((step) => (
              <article key={step.number} className="border-t-2 border-[#a8d544] pt-5">
                <p className="text-xs font-extrabold tracking-[0.18em] text-[#087f91]">{step.number}</p>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-[#14283f]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#667789]">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#dce8e1] bg-[#f4f8f5] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-3xl text-sm leading-7 text-[#526477]">
              A responsible provider should be clear about what is confirmed, what still needs validation and what evidence can be shared. Ask the same questions of every provider you evaluate.
            </p>
            <a href="#project-enquiry" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#087f91] transition hover:text-[#075b67]">
              Discuss your requirements <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="pilot" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#e9f2eb] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative overflow-hidden bg-[#a8d544] px-7 py-10 sm:px-10 sm:py-12">
            <div className="absolute -bottom-20 -right-12 h-64 w-64 rounded-full border-[42px] border-white/20" />
            <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-[#294312]">A focused way to get started</p>
            <div className="relative mt-6 flex items-end gap-3">
              <span className="text-[5.8rem] font-semibold leading-[0.85] tracking-[-0.09em] text-[#10243b] sm:text-[7.5rem]">10 to 20</span>
              <span className="pb-2 text-lg font-semibold leading-tight text-[#294312]">seat<br />pilot</span>
            </div>
            <p className="relative mt-7 max-w-sm text-base leading-7 text-[#314a1d]">
              A 10 to 20 seat pilot is a starting point for discussion, not a capacity promise. We assess the workload, team profile and coverage first, then confirm whether the model is workable.
            </p>
            <p className="relative mt-5 text-xs leading-5 text-[#405d25]">
              Any proposed start date remains subject to recruitment, training, commercial agreement and operational readiness.
            </p>
          </div>
          <div className="px-7 py-10 sm:px-10 sm:py-12 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">What we assess together</p>
            <h2 className="mt-4 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.035em] text-[#10243b] sm:text-3xl">
              Start with clarity. Commit only when the model makes sense.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#667789]">
              Before confirming capacity or timing, we review the operational details that make a project workable.
            </p>
            <div className="mt-8 grid gap-x-7 gap-y-5 sm:grid-cols-2">
              {pilotChecks.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#668b1d]"><Check size={13} strokeWidth={3} /></span>
                  <span className="text-sm leading-6 text-[#405267]">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-[#d7e3da] bg-white/80 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">What you should have before you decide</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {pilotOutputs.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-sm font-semibold text-[#14283f]">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-[#667789]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <a href="#project-enquiry" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] transition hover:text-[#075b67]">
              Discuss a pilot brief <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="delivery" className="scroll-mt-28 border-y border-[#e2eae5] bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">How we work</p>
              <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl lg:text-[3rem]">
                A clear path from first conversation to launch.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-[#667789] lg:justify-self-end">
              We keep the process practical and transparent. Each stage has a clear purpose, and commitments are made only when the details are understood.
            </p>
          </div>
          <div className="mt-14 grid gap-9 md:grid-cols-4 md:gap-6">
            {deliverySteps.map((step, index) => (
              <article key={step.number} className="relative border-t border-[#cad9d1] pt-6">
                <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-[#a8d544] ring-4 ring-white" />
                <p className="text-sm font-bold tracking-[0.16em] text-[#087f91]">{step.number}</p>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-[#14283f]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#667789]">{step.text}</p>
                <p className="mt-4 text-xs font-semibold leading-5 text-[#087f91]">{step.deliverable}</p>
                {index < deliverySteps.length - 1 ? <ArrowRight size={17} className="mt-6 hidden text-[#9bacb8] md:block" aria-hidden="true" /> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">The way we operate</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">
              The operating basics should never be a mystery.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#667789]">
              Customer experience is shaped by the work behind every interaction. We expect the operating basics to be visible, agreed and reviewed.
            </p>
          </div>
          <div className="divide-y divide-[#dfe8e3] border-y border-[#dfe8e3]">
            {operatingPrinciples.map((principle, index) => (
              <article key={principle.title} className="grid gap-3 py-6 sm:grid-cols-[3.25rem_1fr] sm:gap-5 sm:py-7">
                <span className="text-sm font-bold tracking-[0.16em] text-[#087f91]">0{index + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold text-[#14283f]">{principle.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-[#667789]">{principle.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SpsFaqAccordion />

      <section id="leadership" className="scroll-mt-28 border-y border-[#e2eae5] bg-[#f1f6f3] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">The people behind SPS</p>
              <h2 className="mt-4 max-w-md text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">
                Leadership that stays close to the work.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#667789]">
              Company direction, client relationships and people planning are led by the founders, with project requirements reviewed before delivery commitments are made.
            </p>
          </div>

          <div className="mt-11 grid gap-5 lg:grid-cols-2">
            <article className="grid overflow-hidden rounded-[1.7rem] border border-[#e0e8e3] bg-white shadow-[0_12px_36px_rgba(20,40,63,0.05)] sm:grid-cols-[0.82fr_1.18fr]">
              <div className="min-h-[17rem] bg-[#e7eee9]">
                <img
                  src="/images/abhishek-shukla-leadership-full.webp"
                  alt="Abhishek Shukla, Founder, Director and CEO"
                  width={384}
                  height={426}
                  loading="lazy"
                  className="h-full min-h-[17rem] w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Founder</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#10243b]">Abhishek Shukla</h3>
                <p className="mt-1 text-sm font-semibold text-[#087f91]">Founder, Director &amp; CEO</p>
                <p className="mt-4 text-sm leading-7 text-[#667789]">Leads company direction, client relationships and business development, drawing on 7+ years of personal experience across customer experience and operations.</p>
                <a href="https://www.linkedin.com/in/abhishek-shukla-cx" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]" aria-label="Connect with Abhishek Shukla on LinkedIn">
                  <span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] bg-[#0A66C2] text-[11px] font-extrabold leading-none text-white">in</span>
                  Connect on LinkedIn <ArrowUpRight size={15} />
                </a>
              </div>
            </article>

            <article className="grid overflow-hidden rounded-[1.7rem] border border-[#e0e8e3] bg-white shadow-[0_12px_36px_rgba(20,40,63,0.05)] sm:grid-cols-[0.82fr_1.18fr]">
              <div className="min-h-[17rem] bg-[#e7eee9]">
                <img
                  src="https://wmntszoaeernhtogiqal.supabase.co/storage/v1/object/public/company-media/U82200DL2026PTC473526/photo-a0669ecee69741e197e90a9c3c43c366.webp"
                  alt="Abhay Shukla, Co-Founder, Director and CHRO"
                  width={848}
                  height={1264}
                  loading="lazy"
                  className="h-full min-h-[17rem] w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Co-founder</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#10243b]">Abhay Shukla</h3>
                <p className="mt-1 text-sm font-semibold text-[#087f91]">Co-Founder, Director &amp; CHRO</p>
                <p className="mt-4 text-sm leading-7 text-[#667789]">Leads people strategy, HR, talent planning and workplace development to support project-specific team mobilisation.</p>
              </div>
            </article>
          </div>
          <p className="mt-5 text-xs leading-5 text-[#819092]">The experience stated above refers to the founder’s professional background, not the operating history of SPS Nexus Tech Private Limited.</p>
        </div>
      </section>


      <section id="consulting-profile" className="scroll-mt-28 border-y border-[#dce7e1] bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">Founder-led consulting and advisory</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-[-0.045em] text-[#10243b] sm:text-4xl lg:text-[3.2rem]">
              Practical advice for better customer experience and stronger operations.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#5b6d7e] sm:text-lg">
              Alongside building SPS Nexus Tech, I provide founder-led consulting for teams looking to improve customer experience, contact centre performance, service processes and practical AI readiness. The consulting work is a separate advisory engagement, shaped around your business problem and evidence.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-[#dfe8e3] bg-[#fbfcfa] p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#087f91]">01 / Customer experience</p>
                <h3 className="mt-3 text-lg font-semibold text-[#14283f]">Customer journeys and service quality</h3>
                <p className="mt-2 text-sm leading-7 text-[#667789]">Review customer friction, repeat contacts, feedback, service recovery, quality practices and the moments that shape loyalty.</p>
                <a href="/customer-experience-consulting" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">Explore CX consulting <ArrowUpRight size={15} /></a>
              </article>
              <article className="rounded-2xl border border-[#dfe8e3] bg-[#fbfcfa] p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#087f91]">02 / Contact centre operations</p>
                <h3 className="mt-3 text-lg font-semibold text-[#14283f]">Performance, quality and process</h3>
                <p className="mt-2 text-sm leading-7 text-[#667789]">Examine SLA and KPI governance, QA, FCR, AHT, escalations, SOPs, knowledge management and team effectiveness.</p>
                <a href="/contact-centre-bpo-consulting" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">Explore operations consulting <ArrowUpRight size={15} /></a>
              </article>
              <article className="rounded-2xl border border-[#dfe8e3] bg-[#fbfcfa] p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#087f91]">03 / Process improvement</p>
                <h3 className="mt-3 text-lg font-semibold text-[#14283f]">Workflows, SOPs and operating rhythm</h3>
                <p className="mt-2 text-sm leading-7 text-[#667789]">Clarify ownership, simplify handoffs, strengthen knowledge resources and establish practical review routines.</p>
                <a href="/contact-centre-bpo-consulting" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">Review service operations <ArrowUpRight size={15} /></a>
              </article>
              <article className="rounded-2xl border border-[#dfe8e3] bg-[#fbfcfa] p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#087f91]">04 / AI and analytics readiness</p>
                <h3 className="mt-3 text-lg font-semibold text-[#14283f]">Technology with purpose and oversight</h3>
                <p className="mt-2 text-sm leading-7 text-[#667789]">Prioritise use cases, assess workflow and data readiness, define human oversight and select meaningful measures.</p>
                <a href="/ai-readiness-consulting" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">Explore AI readiness <ArrowUpRight size={15} /></a>
              </article>
            </div>
            <div className="mt-8 border-y border-[#dce7e1] py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Selected project experience</p>
              <p className="mt-2 text-xs leading-5 text-[#819092]">Examples from Abhishek’s professional background. Client names and unsupported performance figures are not published.</p>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <article>
                  <h3 className="text-sm font-semibold text-[#14283f]">CX and operational transformation</h3>
                  <p className="mt-2 text-sm leading-7 text-[#667789]">Redesigned customer-support workflows and call flows around service-level, handling-time, first-contact-resolution, productivity and customer-experience priorities.</p>
                </article>
                <article>
                  <h3 className="text-sm font-semibold text-[#14283f]">AI and automation enablement</h3>
                  <p className="mt-2 text-sm leading-7 text-[#667789]">Mapped repetitive service activities and explored AI-assisted workflows and automation opportunities intended to reduce manual effort and improve operational consistency. This is advisory and project experience, not a claim that SPS Nexus Tech sells a launched AI call-centre product.</p>
                </article>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:abhishek@iabhishekshukla.com?subject=Consulting%20enquiry%20for%20Abhishek%20Shukla" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#09213e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#12395f]">Discuss a consulting engagement <ArrowUpRight size={16} /></a>
              <a href="/Abhishek_Shukla_Service_Catalog_Updated.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d0ddd6] px-6 py-3 text-sm font-bold text-[#17324a] transition hover:bg-[#f2f7f4]">View consulting service catalogue</a>
            </div>
          </div>

          <aside className="overflow-hidden rounded-[1.8rem] border border-[#dce7e1] bg-[#f1f6f3] shadow-[0_20px_55px_rgba(20,40,63,0.08)]">
            <div className="grid grid-cols-[0.72fr_1.28fr] items-center gap-4 p-5 sm:p-7">
              <div className="overflow-hidden rounded-2xl bg-white">
                <img src="/about_profile.jpg" alt="Abhishek Shukla, Founder, Director and CEO of SPS Nexus Tech" width={480} height={560} loading="lazy" className="h-36 w-full object-cover object-top sm:h-48" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#087f91]">Your consulting contact</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-[#10243b] sm:text-2xl">Abhishek Shukla</h3>
                <p className="mt-1 text-sm font-semibold text-[#526477]">Founder, Director &amp; CEO</p>
                <p className="mt-3 text-sm leading-6 text-[#667789]">7+ years of personal experience across customer experience and service operations.</p>
              </div>
            </div>
            <div className="border-t border-[#dce7e1] bg-white p-5 sm:p-7">
              <p className="text-sm leading-7 text-[#5b6d7e]">My approach is practical: understand the problem, review the available evidence, identify workable improvements and agree how progress should be measured. Recommendations are tailored to the engagement and are not a guarantee of business results.</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold">
                <a href="https://www.linkedin.com/in/abhishek-shukla-cx" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#087f91] hover:text-[#075b67]"><span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] bg-[#0A66C2] text-[11px] font-extrabold leading-none text-white">in</span> LinkedIn profile</a>
                <a href="https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" target="_blank" rel="noopener noreferrer" className="text-[#087f91] hover:text-[#075b67]">Thinkers360 profile <ArrowUpRight size={14} className="inline" /></a>
                <a href="https://x.com/Abhishek1610200" target="_blank" rel="noopener noreferrer" className="text-[#087f91] hover:text-[#075b67]">X profile <ArrowUpRight size={14} className="inline" /></a>
                <a href="https://www.instagram.com/cxai.leader?igsh=ZzUzMDNod3l3cTRq" target="_blank" rel="noopener noreferrer" className="text-[#087f91] hover:text-[#075b67]">Instagram <ArrowUpRight size={14} className="inline" /></a>
                <a href="https://www.youtube.com/@CXAILeader" target="_blank" rel="noopener noreferrer" className="text-[#087f91] hover:text-[#075b67]">YouTube <ArrowUpRight size={14} className="inline" /></a>
                <a href="/Abhishek_Shukla_Resume.pdf" target="_blank" rel="noopener noreferrer" className="text-[#087f91] hover:text-[#075b67]">View CV <ArrowUpRight size={14} className="inline" /></a>
              </div>
              <p className="mt-5 border-t border-[#e7ede9] pt-4 text-xs leading-5 text-[#819092]">Abhishek’s professional experience and credentials are personal to the founder. They are not presented as the operating track record or certifications of SPS Nexus Tech Private Limited.</p>
            </div>
          </aside>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-28 bg-[#f1f6f3] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">Credentials and recognition</p>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.045em] text-[#10243b] sm:text-4xl">The learning and recognition behind the work.</h2>
            </div>
            <p className="max-w-3xl text-base leading-8 text-[#667789] lg:justify-self-end">A selection of Abhishek’s professional learning certificates and Thinkers360 recognition badges. Select a certificate image to view it at full size. The credentials belong to the founder personally, not to the company.</p>
          </div>

          <div className="mt-10">
            <div className="flex flex-col gap-3 border-b border-[#d5e1da] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Thought leadership</p><h3 className="mt-2 text-xl font-semibold text-[#10243b]">Thinkers360 recognition</h3></div>
              <a href="https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">View Thinkers360 profile <ArrowUpRight size={15} /></a>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <article className="flex items-center gap-4 rounded-2xl border border-[#dfe8e3] bg-white p-4">
                <img src="/certificates/thinkers360-leadership.png" alt="Thinkers360 Certified Expert in Leadership badge" width={96} height={144} loading="lazy" className="h-28 w-20 shrink-0 object-contain" />
                <div><h4 className="text-sm font-semibold text-[#14283f]">Certified Expert in Leadership</h4><p className="mt-1 text-xs leading-5 text-[#667789]">Thinkers360 recognition badge</p></div>
              </article>
              <article className="flex items-center gap-4 rounded-2xl border border-[#dfe8e3] bg-white p-4">
                <img src="/certificates/thinkers360-ai-ethics.png" alt="Thinkers360 Top 50 Thought Leader in AI Ethics badge" width={96} height={144} loading="lazy" className="h-28 w-20 shrink-0 object-contain" />
                <div><h4 className="text-sm font-semibold text-[#14283f]">Top 50 Thought Leader: AI Ethics</h4><p className="mt-1 text-xs leading-5 text-[#667789]">Thinkers360 badge</p></div>
              </article>
              <article className="flex items-center gap-4 rounded-2xl border border-[#dfe8e3] bg-white p-4">
                <img src="/certificates/thinkers360-agile.png" alt="Thinkers360 Top 100 Thought Leader in Agile badge" width={96} height={144} loading="lazy" className="h-28 w-20 shrink-0 object-contain" />
                <div><h4 className="text-sm font-semibold text-[#14283f]">Top 100 Thought Leader: Agile</h4><p className="mt-1 text-xs leading-5 text-[#667789]">Thinkers360 badge</p></div>
              </article>
              <article className="flex items-center gap-4 rounded-2xl border border-[#dfe8e3] bg-white p-4">
                <img src="/certificates/thinkers360-lean-startup.png" alt="Thinkers360 Top 50 Thought Leader in Lean Startup badge" width={96} height={144} loading="lazy" className="h-28 w-20 shrink-0 object-contain" />
                <div><h4 className="text-sm font-semibold text-[#14283f]">Top 50 Thought Leader: Lean Startup</h4><p className="mt-1 text-xs leading-5 text-[#667789]">Thinkers360 badge</p></div>
              </article>
            </div>
          </div>

          <div className="mt-12">
            <div className="border-b border-[#d5e1da] pb-5"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Certificates and courses</p><h3 className="mt-2 text-xl font-semibold text-[#10243b]">Professional development</h3></div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <a href="/certificates/lean-six-sigma.jpg" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-[#dfe8e3] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-44 items-center justify-center bg-white p-3"><img src="/certificates/lean-six-sigma.jpg" alt="Lean Six Sigma White Belt certificate from CSSC" loading="lazy" className="max-h-full max-w-full object-contain" /></div>
                <div className="border-t border-[#edf1ee] p-5"><h4 className="font-semibold text-[#14283f]">Lean Six Sigma White Belt</h4><p className="mt-1 text-sm text-[#667789]">Council for Six Sigma Certification · 7 March 2026</p><p className="mt-2 text-xs text-[#819092]">Certificate number: 4BTh0kv2Hq</p></div>
              </a>
              <a href="/certificates/linkedin-cx.png" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-[#dfe8e3] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-44 items-center justify-center bg-white p-3"><img src="/certificates/linkedin-cx.png" alt="LinkedIn Learning Customer Experience Leadership certificate" loading="lazy" className="max-h-full max-w-full object-contain" /></div>
                <div className="border-t border-[#edf1ee] p-5"><h4 className="font-semibold text-[#14283f]">Customer Experience Leadership</h4><p className="mt-1 text-sm text-[#667789]">LinkedIn Learning · 27 May 2026</p></div>
              </a>
              <a href="/certificates/hp-life.jpg" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-[#dfe8e3] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-44 items-center justify-center bg-white p-3"><img src="/certificates/hp-life.jpg" alt="HP LIFE Effective Leadership certificate" loading="lazy" className="max-h-full max-w-full object-contain" /></div>
                <div className="border-t border-[#edf1ee] p-5"><h4 className="font-semibold text-[#14283f]">Effective Leadership</h4><p className="mt-1 text-sm text-[#667789]">HP LIFE, HP Foundation · 19 April 2026</p></div>
              </a>
              <a href="/certificates/linkedin-learning.jpg" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-[#dfe8e3] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-44 items-center justify-center bg-white p-3"><img src="/certificates/linkedin-learning.jpg" alt="LinkedIn Learning AI-Driven Project Manager certificate" loading="lazy" className="max-h-full max-w-full object-contain" /></div>
                <div className="border-t border-[#edf1ee] p-5"><h4 className="font-semibold text-[#14283f]">The AI-Driven Project Manager: 10X Your Productivity with Generative AI</h4><p className="mt-1 text-sm text-[#667789]">LinkedIn Learning · 3 June 2026</p></div>
              </a>
              <a href="/certificates/ibm-skillsbuild.jpg" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-[#dfe8e3] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-44 items-center justify-center bg-white p-3"><img src="/certificates/ibm-skillsbuild.jpg" alt="IBM SkillsBuild Knowledge Management Systems and Customer Analytics certificate" loading="lazy" className="max-h-full max-w-full object-contain" /></div>
                <div className="border-t border-[#edf1ee] p-5"><h4 className="font-semibold text-[#14283f]">Knowledge Management Systems and Customer Analytics</h4><p className="mt-1 text-sm text-[#667789]">IBM SkillsBuild · 20 April 2026 · 2.5 learning hours</p></div>
              </a>
              <a href="/certificates/tcs-ion.jpg" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-[#dfe8e3] bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-44 items-center justify-center bg-white p-3"><img src="/certificates/tcs-ion.jpg" alt="TCS iON and IndiaAI YUVA AI For ALL certificate" loading="lazy" className="max-h-full max-w-full object-contain" /></div>
                <div className="border-t border-[#edf1ee] p-5"><h4 className="font-semibold text-[#14283f]">YUVA AI For ALL</h4><p className="mt-1 text-sm text-[#667789]">TCS iON and IndiaAI · 17 July 2026</p></div>
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-6 rounded-[1.7rem] border border-[#d8e4dc] bg-white p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Additional learning and credentials</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#526477]">
                <li><strong className="text-[#14283f]">PMI:</strong> Fundamentals of Agile Project Management and Fundamentals of Predictive Project Management.</li>
                <li><strong className="text-[#14283f]">Microsoft and LinkedIn:</strong> Career Essentials in Generative AI, Microsoft 365 Copilot for Work, Ethics in the Age of Generative AI, and AI Literacy for Everyone.</li>
                <li><strong className="text-[#14283f]">Skill India Digital Hub:</strong> Registered Trainer, registration TR688902.</li>
                <li><strong className="text-[#14283f]">Skylark Institute of Travel:</strong> Diploma in Travel &amp; Tourism Management.</li>
              </ul>
            </div>
            <div className="flex flex-col justify-center border-t border-[#e7ede9] pt-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
              <h3 className="text-xl font-semibold text-[#10243b]">Review the full professional profile</h3>
              <p className="mt-3 text-sm leading-7 text-[#667789]">Explore the CV for the broader experience and project background, or view the service catalogue for a concise overview of consulting areas.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="/Abhishek_Shukla_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#09213e] px-5 py-3 text-sm font-bold text-white hover:bg-[#12395f]">Open CV <ArrowUpRight size={15} /></a>
                <a href="/Abhishek_Shukla_Service_Catalog_Updated.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#d0ddd6] px-5 py-3 text-sm font-bold text-[#17324a] hover:bg-[#f2f7f4]">Service catalogue <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="company" className="scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 border-b border-[#dfe8e3] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">Corporate information</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-[#10243b] sm:text-3xl">SPS Nexus Tech Private Limited</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#667789]">An India-based company focused on human-led customer support, contact centre and back-office outsourcing project opportunities.</p>
            </div>
            <p className="text-sm font-semibold text-[#087f91]">Human Connections. Smarter Support. Stronger Businesses.</p>
          </div>
          <div className="grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#87959f]">Corporate identity number</p><p className="mt-2 text-sm font-semibold text-[#14283f]">U82200DL2026PTC473526</p></div>
            <div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#87959f]">Date of incorporation</p><p className="mt-2 text-sm font-semibold text-[#14283f]">21 December 2026</p></div>
            <div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#87959f]">Registered location</p><p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#14283f]"><MapPin size={15} className="text-[#087f91}" /> New Delhi, Delhi, India</p></div>
            <div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#87959f]">Business enquiries</p><a href="mailto:abhishek@iabhishekshukla.com" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#087f91] hover:underline"><Mail size={15} /> Email the company</a></div>
          </div>
          <a href="https://companies.dubleu.co/company/sps-nexus-tech-private-limited-U82200DL2026PTC473526" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">
            View company registration profile <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="bg-[#071a33] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:gap-14">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#b7e66a]">Start a conversation</p>
            <h2 className="mt-5 max-w-md text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl lg:text-[3.15rem]">
              Let’s understand what your customers need.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
              Tell us a little about your operation. We’ll use the brief to understand the requirement and whether a project discussion is the right next step.
            </p>
            <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 text-[#b7e66a]" />
                <div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Business enquiries</p><a href="mailto:abhishek@iabhishekshukla.com" className="mt-1 inline-block text-sm font-semibold text-white hover:text-[#b7e66a]">abhishek@iabhishekshukla.com</a></div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-[#b7e66a]" />
                <div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Based in</p><p className="mt-1 text-sm font-semibold text-white">New Delhi, India</p></div>
              </div>
            </div>
            <p className="mt-8 text-xs leading-5 text-slate-400">Please do not include passwords, system credentials or customer personal data in an initial enquiry.</p>
          </div>
          <div id="project-enquiry" className="scroll-mt-28">
            <SpsBpoEnquiryForm />
          </div>
        </div>
      </section>

      <footer className="bg-[#041225] px-5 py-8 text-slate-400 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="flex items-center gap-3">
              <img src="/sps-nexus-symbol.svg" alt="SPS Nexus Tech logo" width={58} height={51} className="h-[48px] w-[56px] shrink-0 object-contain" />
              <p className="text-[11px] font-extrabold tracking-[0.09em] text-white sm:text-xs">SPS NEXUS TECH PVT LTD</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a href="#services" className="hover:text-white">Services</a>
              <a href="#industries" className="hover:text-white">Industries</a>
              <a href="#buyer-journey" className="hover:text-white">Buyer guide</a>
              <a href="#delivery" className="hover:text-white">How we work</a>
              <a href="#consulting-profile" className="hover:text-white">Consulting</a>
              <a href="#credentials" className="hover:text-white">Credentials</a>
              <a href="#leadership" className="hover:text-white">Leadership</a>
              <a href="#company" className="hover:text-white">Company</a>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} SPS Nexus Tech Private Limited. All rights reserved.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              <a href="https://www.linkedin.com/in/abhishek-shukla-cx" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white"><span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0A66C2] text-[10px] font-extrabold leading-none text-white">in</span> LinkedIn</a>
              <a href="mailto:abhishek@iabhishekshukla.com" className="hover:text-white">Business enquiries</a>
              <a href="https://companies.dubleu.co/company/sps-nexus-tech-private-limited-U82200DL2026PTC473526" target="_blank" rel="noopener noreferrer" className="hover:text-white">Company profile</a>
              <a href="/privacy" className="hover:text-white">Privacy</a>
              <a href="/terms" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </footer>
      <SiteAssistant variant="sps" />
    </main>
  );
}
