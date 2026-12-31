import type { Metadata } from "next";
import SpsBpoEnquiryForm from "@/components/SpsBpoEnquiryForm";
import SpsFaqAccordion from "@/components/SpsFaqAccordion";
import SpsBpoNavigation from "@/components/SpsBpoNavigation";
import SiteAssistant from "@/components/SiteAssistant";
import SpsFounderCredibility from "@/components/SpsFounderCredibility";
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
  title: "Customer Support Outsourcing from India | SPS Nexus Tech",
  description:
    "Human-led customer support outsourcing from India for US, UK and Canadian businesses. Scope calls, email, order support and back-office tasks. Enquire today.",
  alternates: { canonical: "/customer-support-outsourcing" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    title: "Customer Support Outsourcing from India | SPS Nexus Tech",
    description:
      "Human-led customer support outsourcing from India for US, UK and Canadian businesses. Scope calls, email, order support and back-office tasks. Enquire today.",
    siteName: "SPS Nexus Tech",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SPS Nexus Tech — human-led customer support outsourcing from India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Support Outsourcing from India | SPS Nexus Tech",
    description:
      "Human-led customer support outsourcing from India for US, UK and Canadian businesses. Scope calls, email, order support and back-office tasks.",
    creator: "@Abhishek1610200",
    images: ["/opengraph-image"],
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
    question: "What is customer support outsourcing from India?",
    answer:
      "Customer support outsourcing from India means a business works with an India-based service provider to handle agreed customer-facing or related operational tasks. Depending on the project, this may include inbound calls, customer email, order and delivery enquiries, appointment follow-ups and defined back-office workflows. The channels, staffing, service hours, training, quality measures and data-access arrangements should be agreed before delivery begins.",
  },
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
    question: "Can you work with businesses in the US, UK and Canada?",
    answer:
      "We welcome project enquiries from businesses in the United States, United Kingdom and Canada. Required time-zone coverage, language needs, systems access, applicable data-protection obligations and commercial feasibility are reviewed before confirming delivery.",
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
  {
    question: "How do you approach client data and system access?",
    answer:
      "Before any live customer data or production-system access is provided, the project must have written agreement on confidentiality, access permissions, approved systems, data boundaries, incident contacts and exit or deletion responsibilities. Specific privacy and cross-border requirements are reviewed for each engagement.",
  },
  {
    question: "Do you hold ISO 27001 or SOC 2 certification?",
    answer:
      "SPS Nexus Tech does not currently claim ISO 27001 or SOC 2 certification. If a specific certification or control is mandatory for your procurement process, please raise it during discovery so we can assess fit transparently before making any commitment.",
  },
  {
    question: "How can SPS Nexus Tech plan customer support for US time zones?",
    answer:
      "We assess the required Eastern, Central, Mountain or Pacific service window, expected workload, staffing, daylight-saving changes and escalation coverage. Exact shifts and service levels are confirmed only after feasibility review and written agreement. We do not promise existing 24/7 coverage.",
  },
  {
    question: "Can you scope customer service outsourcing around UK GMT and BST hours?",
    answer:
      "UK coverage is assessed around the requested working hours, GMT/BST seasonal changes, handovers, public-holiday expectations and the staffing plan. Any final schedule and service levels must be documented in the project scope before launch.",
  },
  {
    question: "Can SPS Nexus Tech support Canadian time zones and French-language requirements?",
    answer:
      "We can assess Eastern, Central, Mountain and Pacific coverage requirements for a proposed project. French-language or Quebec-specific work is considered separately and is included only when qualified language capability, staffing and applicable operating requirements are verified and agreed. We do not currently promise bilingual coverage as a standard service.",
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

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.iabhishekshukla.com/customer-support-outsourcing#service",
    name: "Human-led customer support outsourcing",
    serviceType:
      "Customer support outsourcing, contact centre support and project-defined back-office operations",
    description:
      "India-based, human-led support services including inbound call handling, outbound follow-ups, customer email and query support, e-commerce order support and project-defined back-office operations.",
    provider: { "@id": "https://www.iabhishekshukla.com/#organization" },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Businesses in the United States, United Kingdom and Canada evaluating customer support outsourcing",
    },
    category: "Human-led customer support outsourcing",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.iabhishekshukla.com/customer-support-outsourcing#webpage",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    name: "Customer Support Outsourcing from India | SPS Nexus Tech",
    description:
      "Human-led customer support outsourcing from India for businesses in the United States, United Kingdom and Canada, with project-defined call, email, order and back-office support.",
    inLanguage: "en",
    isPartOf: { "@id": "https://www.iabhishekshukla.com/#website" },
    about: { "@id": "https://www.iabhishekshukla.com/#organization" },
    mainEntity: { "@id": "https://www.iabhishekshukla.com/customer-support-outsourcing#service" },
    breadcrumb: {
      "@id": "https://www.iabhishekshukla.com/customer-support-outsourcing#breadcrumb",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.iabhishekshukla.com/customer-support-outsourcing#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.iabhishekshukla.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Customer Support Outsourcing",
        item: "https://www.iabhishekshukla.com/customer-support-outsourcing",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#fbfcfa] text-[#14283f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SpsBpoNavigation />

      <section className="relative overflow-hidden bg-[#f1f6f3]">
        <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[#d8eee8]/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-20">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">
              <span className="h-2 w-2 rounded-full bg-[#a8d544]" />
              People-led CX delivery · India for US, UK & Canada
            </p>
            <h1 className="mt-6 max-w-3xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.055em] text-[#10243b] sm:text-5xl lg:text-[3.9rem]">
              Customer support outsourcing from India for US, UK &amp; Canada.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#536477] sm:text-lg">
              Get human-led customer support that feels like part of your team. SPS Nexus Tech is based in India and invites enquiries from US, UK and Canadian businesses. We scope inbound calls, agreed outbound follow-ups, customer email, order enquiries and defined back-office workflows around your customers, service windows and operating requirements.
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
                India-based · US, UK & Canada projects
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
              Customer support outsourcing means assigning agreed customer conversations and related operational tasks to a specialist delivery partner. For each project, we define the channels, workflows, people, service hours, quality checks and escalation rules before work begins. We start with your workflow, rather than a pre-packed service bundle.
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


      <section id="markets" className="scroll-mt-28 border-y border-[#dfe8e3] bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">Markets we serve</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">
              Customer support outsourcing shaped around your market.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#667789]">
              One service page, with the practical questions that matter to buyers in the United States, United Kingdom and Canada. Every engagement is assessed individually; working hours, staffing, pricing, data access and launch dates are confirmed only in a written project scope.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <article id="market-us" className="scroll-mt-28 rounded-[1.6rem] border border-[#dce7e0] bg-[#f5f8f5] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">United States</p>
              <h3 className="mt-3 text-xl font-semibold leading-tight text-[#10243b]">Customer support outsourcing for US businesses</h3>
              <p className="mt-4 text-sm leading-7 text-[#5e6e80]">
                Assess inbound calls, email, e-commerce order enquiries and defined back-office tasks around Eastern, Central, Mountain or Pacific service windows. Proposed schedules must account for daylight-saving changes, workload, staffing and escalation coverage.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#5e6e80]">
                USD commercial terms can be discussed and recorded in the proposal where agreed. Before any live data access, review confidentiality, access controls, retention, incident handling and applicable CCPA/CPRA or other state privacy requirements with the appropriate advisers.
              </p>
              <a href="#project-enquiry" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">
                Discuss a US project <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article id="market-uk" className="scroll-mt-28 rounded-[1.6rem] border border-[#dce7e0] bg-[#f5f8f5] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">United Kingdom</p>
              <h3 className="mt-3 text-xl font-semibold leading-tight text-[#10243b]">Customer service outsourcing for UK businesses</h3>
              <p className="mt-4 text-sm leading-7 text-[#5e6e80]">
                Scope customer calls, email, post-purchase queries and defined admin workflows around agreed UK service hours. Scheduling should account for GMT/BST changes, handovers, public-holiday expectations and the coverage that can actually be staffed.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#5e6e80]">
                GBP commercial terms can be discussed where agreed. Where personal data is involved, the parties should document controller/processor roles, processing instructions, security measures and any required UK-to-India international transfer safeguards before access begins.
              </p>
              <a href="#project-enquiry" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">
                Discuss a UK project <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article id="market-ca" className="scroll-mt-28 rounded-[1.6rem] border border-[#dce7e0] bg-[#f5f8f5] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Canada</p>
              <h3 className="mt-3 text-xl font-semibold leading-tight text-[#10243b]">Customer support outsourcing for Canadian businesses</h3>
              <p className="mt-4 text-sm leading-7 text-[#5e6e80]">
                Review voice, email, order enquiries and project-defined back-office work across Eastern, Central, Mountain and Pacific time windows. The schedule, team profile and escalation model must be validated against the workload before coverage is confirmed.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#5e6e80]">
                CAD commercial terms can be discussed where agreed. Privacy requirements may include PIPEDA and applicable provincial laws. French-language or Quebec-specific support is assessed separately and is included only if qualified language coverage and the relevant operating requirements are explicitly confirmed.
              </p>
              <a href="#project-enquiry" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">
                Discuss a Canadian project <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          </div>

          <div className="mt-8 rounded-2xl border border-[#dce8e1] bg-[#f4f8f5] p-5 sm:p-6">
            <p className="text-sm leading-7 text-[#526477]">
              <strong className="text-[#14283f]">A note on readiness:</strong> a 10 to 20 seat pilot is a discussion range, not an existing capacity promise. Recruitment, training, service hours, language, pricing and go-live timing are subject to feasibility checks, written agreement and operational readiness. SPS Nexus Tech does not claim SOC 2 or ISO 27001 certification, or blanket compliance with any privacy law.
            </p>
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


      <section id="delivery-governance" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Delivery governance</p>
              <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">The paperwork and operating rhythm behind a dependable service.</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-[#667789]">Before mobilisation, each engagement is shaped around an agreed service scope, client responsibilities, quality measures and escalation path. The exact documents and controls are tailored to the work, markets and applicable legal requirements.</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Confidentiality & NDA", "Define confidential information, permitted use, authorised access, disclosures and return or deletion."],
              ["Statement of Work", "Record service scope, staffing assumptions, coverage, exclusions, dependencies, pricing and change control."],
              ["Data Processing Terms", "Where applicable, document data roles, instructions, security measures, subprocessors, cross-border transfers and deletion."],
              ["Service Level Schedule", "Agree metric definitions, measurement sources, targets, reporting windows, exclusions and review rules."],
              ["Quality Assurance Plan", "Set the scorecard, critical errors, sample approach, calibration, coaching and corrective actions."],
              ["Escalation & Continuity", "Name severity levels, contacts, decision owners, incident steps, service continuity and exit responsibilities."],
            ].map(([heading, detail], index) => (
              <article key={heading} className="group rounded-2xl border border-[#e0e8e3] bg-[#fbfcfa] p-6 transition hover:-translate-y-1 hover:border-[#b8d5cc] hover:bg-white hover:shadow-[0_16px_36px_rgba(20,40,63,0.07)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf7f5] text-sm font-bold text-[#087f91]">0{index + 1}</div>
                <h3 className="mt-5 text-base font-semibold text-[#14283f]">{heading}</h3>
                <p className="mt-2 text-sm leading-6 text-[#667789]">{detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 rounded-[1.6rem] bg-[#09213e] p-6 text-white sm:p-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#b7e66a]">Illustrative quality scorecard</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Measure what matters. Agree the targets first.</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">The measures below are examples for project design, not current performance claims or guaranteed service levels. Definitions, sample sizes and targets are agreed with each client before launch.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Process accuracy", "Correct completion of required steps and policy checks."],
                ["Customer communication", "Clarity, empathy, ownership and professional tone."],
                ["Resolution quality", "Correct outcomes and appropriate escalation."],
                ["Response and service level", "Contacts handled within an agreed time threshold."],
                ["First contact resolution", "Repeat-contact definition agreed by channel."],
                ["Backlog and ageing", "Open work grouped by agreed age bands."],
              ].map(([metric, definition]) => (
                <div key={metric} className="border-l-2 border-[#a8d544] pl-4">
                  <h4 className="text-sm font-semibold text-white">{metric}</h4>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{definition}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-[#819092]">NDA, DPA, SOW and SLA documents are engagement-specific working drafts and must be reviewed by the relevant legal and data-protection advisers before signature. No legal certification or fixed service target is implied by this overview.</p>
        </div>
      </section>

      <section id="data-handling" className="scroll-mt-28 border-y border-[#e2eae5] bg-[#f7f9f7] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Client data and system access</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#10243b] sm:text-4xl">Trust starts before the first customer interaction.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#667789]">Every project is assessed for the information, systems and customer data it involves. Before any live customer data or production-system access is provided, the client and SPS Nexus Tech must agree the applicable safeguards and responsibilities in writing.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Confidentiality first", "Agree confidentiality terms and, where required, a data-processing agreement before project access."],
                ["Controlled access", "Define named users, least-privilege permissions, approved devices and secure access methods with the client."],
                ["Clear data boundaries", "Document what information the team may view, use, record, retain and share, including escalation restrictions."],
                ["Incident and exit planning", "Agree incident notification contacts, access removal, data return or deletion and project exit responsibilities."],
              ].map(([heading, detail]) => (
                <article key={heading} className="rounded-2xl border border-[#dfe8e3] bg-white p-5">
                  <div className="flex items-center gap-2 text-[#087f91]"><ShieldCheck size={17} /><h3 className="text-sm font-semibold text-[#14283f]">{heading}</h3></div>
                  <p className="mt-3 text-sm leading-6 text-[#667789]">{detail}</p>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-6 text-xs leading-5 text-[#718092]">Specific legal, privacy, security and cross-border data requirements are reviewed for each engagement. SPS Nexus Tech does not claim a security certification or regulatory approval unless it is separately verified and expressly documented.</p>
        </div>
      </section>

      <SpsFaqAccordion />

      <section id="leadership" className="scroll-mt-28 border-y border-[#e2eae5] bg-[#f1f6f3] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.19em] text-[#087f91]">Leadership team</p>
              <h2 className="mt-4 max-w-md text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">
                The People Behind SPS Nexus Tech Pvt Ltd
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

      <SpsFounderCredibility />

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
            <div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#87959f]">Business enquiries</p><a href="mailto:sales@iabhishekshukla.com" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#087f91] hover:underline"><Mail size={15} /> sales@iabhishekshukla.com</a></div>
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
                <div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Business enquiries</p><a href="mailto:sales@iabhishekshukla.com" className="mt-1 inline-block text-sm font-semibold text-white hover:text-[#b7e66a]">sales@iabhishekshukla.com</a></div>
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
            <a href="/" aria-label="SPS Nexus Tech Private Limited home" className="inline-flex w-fit items-center gap-3">
              <img src="/sps-nexus-symbol.svg" alt="" aria-hidden="true" width={52} height={46} className="h-[42px] w-[48px] shrink-0 object-contain" />
              <span className="flex flex-col leading-none text-white">
                <span className="text-[12px] font-extrabold tracking-[0.08em] sm:text-[13px]">SPS NEXUS TECH</span>
                <span className="mt-1 text-[9px] font-bold tracking-[0.22em] text-slate-300 sm:text-[10px]">PVT LTD</span>
              </span>
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a href="#services" className="hover:text-white">Services</a>
              <a href="#industries" className="hover:text-white">Industries</a>
              <a href="#buyer-journey" className="hover:text-white">Buyer guide</a>
              <a href="#delivery" className="hover:text-white">How we work</a>
              <a href="#delivery-governance" className="hover:text-white">Delivery standards</a>
              <a href="#leadership" className="hover:text-white">Leadership</a>
              <a href="#founder-credibility" className="hover:text-white">Founder consulting</a>
              <a href="#credentials" className="hover:text-white">Credentials</a>
              <a href="#company" className="hover:text-white">Company</a>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} SPS Nexus Tech Private Limited. All rights reserved.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              <a href="https://www.linkedin.com/in/abhishek-shukla-cx" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white"><span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0A66C2] text-[10px] font-extrabold leading-none text-white">in</span> LinkedIn</a>
              <a href="mailto:sales@iabhishekshukla.com" className="hover:text-white">sales@iabhishekshukla.com</a>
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
