import type { Metadata } from "next";
import SpsBpoEnquiryForm from "@/components/SpsBpoEnquiryForm";
import SpsFaqAccordion from "@/components/SpsFaqAccordion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ClipboardCheck,
  Clock3,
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
  title: "Customer Support Outsourcing & BPO Services | SPS Nexus Tech",
  description:
    "Explore human-led customer support, call handling, e-commerce support and back-office outsourcing with SPS Nexus Tech. Project scope, staffing and launch feasibility are confirmed before commitment.",
  alternates: { canonical: "/customer-support-outsourcing" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.iabhishekshukla.com/customer-support-outsourcing",
    title: "Human-led Customer Support Outsourcing | SPS Nexus Tech",
    description:
      "A people-led approach to customer support and back-office operations. Discuss a project or 10–20 seat pilot with SPS Nexus Tech.",
    siteName: "SPS Nexus Tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Support Outsourcing | SPS Nexus Tech",
    description:
      "Human-led customer support, contact centre and back-office services, planned around your requirements.",
    creator: "@Abhishek1610200",
  },
};

const services = [
  {
    icon: PhoneCall,
    number: "01",
    title: "Inbound call handling",
    text: "Customer enquiries, product and service questions, appointment requests, and agreed call-routing or escalation workflows.",
    examples: ["Customer enquiries", "Appointment requests", "Service follow-ups"],
  },
  {
    icon: Headphones,
    number: "02",
    title: "Outbound calling",
    text: "Structured follow-ups, appointment confirmations, feedback calls and other clearly scoped calling campaigns.",
    examples: ["Customer follow-ups", "Appointment confirmation", "Feedback calls"],
  },
  {
    icon: Mail,
    number: "03",
    title: "Email & query support",
    text: "Customer email and agreed ticket queues supported by documented response guidelines and escalation rules.",
    examples: ["Email queues", "Customer queries", "Escalation handling"],
  },
  {
    icon: ShoppingBag,
    number: "04",
    title: "E-commerce & order support",
    text: "Order-status questions, delivery updates, return and exchange enquiries, and customer follow-ups based on your policies.",
    examples: ["Order status", "Delivery updates", "Returns & exchanges"],
  },
  {
    icon: ClipboardCheck,
    number: "05",
    title: "Back-office operations",
    text: "Project-defined administrative work such as data entry, documentation, verification and routine process support.",
    examples: ["Data entry", "Document processing", "Verification tasks"],
  },
  {
    icon: Users,
    number: "06",
    title: "Project-based team setup",
    text: "Role definition, recruitment planning, process familiarisation and training preparation for an agreed project scope.",
    examples: ["Role profiles", "Recruitment planning", "Process training"],
  },
];

const industries = [
  {
    title: "E-commerce & DTC",
    text: "Order questions, delivery updates, returns, exchanges and post-purchase support.",
    icon: ShoppingBag,
  },
  {
    title: "Logistics & delivery",
    text: "Shipment enquiries, delivery coordination, status updates and customer follow-ups.",
    icon: Workflow,
  },
  {
    title: "Travel & hospitality",
    text: "Booking enquiries, reservation support, itinerary questions and service follow-ups.",
    icon: Clock3,
  },
  {
    title: "Home & field services",
    text: "Appointment coordination, service enquiries, scheduling updates and routine follow-ups.",
    icon: Building2,
  },
  {
    title: "Education & training",
    text: "Learner enquiries, course information, enrolment follow-ups and administrative support.",
    icon: MessageSquareText,
  },
];

const delivery = [
  {
    step: "01",
    title: "Understand the requirement",
    text: "We review your customer journey, channels, expected volumes, operating hours, languages and target outcomes.",
  },
  {
    step: "02",
    title: "Check operational feasibility",
    text: "We assess role profiles, recruitment needs, training effort, systems, quality expectations, data controls and launch dependencies.",
  },
  {
    step: "03",
    title: "Agree the engagement",
    text: "Scope, pricing, responsibilities, service measures, escalation paths, reporting and milestones are documented before work begins.",
  },
  {
    step: "04",
    title: "Mobilise for the project",
    text: "Following contract approval, project-specific recruitment and training can be arranged against the agreed plan. Start dates are confirmed only after readiness is assessed.",
  },
];

const operatingControls = [
  {
    title: "Process & knowledge",
    text: "Document the workflows, scripts, knowledge resources and escalation paths that the team will follow.",
  },
  {
    title: "Quality approach",
    text: "Agree the quality scorecard, review method, calibration rhythm and corrective-action ownership.",
  },
  {
    title: "Coverage & planning",
    text: "Confirm shifts, volumes, language requirements, attendance expectations and service windows.",
  },
  {
    title: "Reporting & review",
    text: "Define the operational measures, reporting frequency, review meetings and decision owners.",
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
    question: "Can you work with businesses in the US and UK?",
    answer:
      "We welcome project enquiries from businesses in the US and UK. Required time-zone coverage, language needs, systems access, data-protection obligations and commercial feasibility are reviewed before confirming delivery.",
  },
  {
    question: "Can we start with a 10–20 seat pilot?",
    answer:
      "A 10–20 seat pilot can be discussed. The practical team size, recruitment plan, operating hours and launch timeline depend on the workload, role profile and feasibility review. A pilot is not confirmed until the delivery plan is agreed in writing.",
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

const pilotItems = [
  "Expected calls, emails, cases or records",
  "Required service hours and time zones",
  "Role profiles, language and training needs",
  "Scripts, SOPs and escalation requirements",
  "Systems, access and data-handling expectations",
  "Quality measures and reporting cadence",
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
    <main className="min-h-screen bg-[#f7f9fc] text-[#10233f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-2.5 sm:px-6 lg:px-8">
          <a href="/" aria-label="SPS Nexus Tech home" className="flex shrink-0 items-center">
            <img
              src="/sps-nexus-tech-private-limited-logo.webp"
              alt="SPS Nexus Tech Private Limited"
              width={500}
              height={300}
              className="h-[64px] w-[112px] object-contain sm:h-[72px] sm:w-[124px] lg:h-[78px] lg:w-[130px]"
            />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            <a href="#services" className="text-sm font-semibold text-slate-600 transition hover:text-[#087f91]">Services</a>
            <a href="#industries" className="text-sm font-semibold text-slate-600 transition hover:text-[#087f91]">Industries</a>
            <a href="#delivery" className="text-sm font-semibold text-slate-600 transition hover:text-[#087f91]">How we work</a>
            <a href="#leadership" className="text-sm font-semibold text-slate-600 transition hover:text-[#087f91]">Leadership</a>
            <a href="#company" className="text-sm font-semibold text-slate-600 transition hover:text-[#087f91]">Company</a>
          </nav>

          <a
            href="#project-enquiry"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#09213e] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#12395f] sm:px-5"
          >
            <span className="hidden sm:inline">Discuss a project</span>
            <span className="sm:hidden">Enquire</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-[#071a33] text-white">
        <div className="pointer-events-none absolute -right-40 -top-44 h-[34rem] w-[34rem] rounded-full bg-[#0cb7c6]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-64 left-[38%] h-[34rem] w-[34rem] rounded-full bg-[#9bcf36]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#a8edf0]">
              <span className="h-2 w-2 rounded-full bg-[#9bcf36]" />
              SPS Nexus Tech · Human-led BPO
            </div>
            <h1 className="mt-7 max-w-3xl text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[3.65rem]">
              Customer support that feels human.{" "}
              <span className="text-[#8de0e4]">Operations built around your business.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Human-led customer support and back-office outsourcing for growing businesses. We shape each project around your customers, channels, operating hours and service requirements.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#project-enquiry"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#a9d847] px-6 py-3.5 font-bold text-[#09213e] shadow-[0_12px_34px_rgba(169,216,71,0.18)] transition hover:bg-[#b9e85b]"
              >
                Discuss a 10–20 seat pilot <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:border-white/40 hover:bg-white/[0.06]"
              >
                Explore our services
              </a>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-400">
              US and UK project enquiries welcome. Team size, time-zone coverage and launch dates are confirmed only after a feasibility review.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#a9d847]" /> People-led support</span>
              <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#a9d847]" /> Project-scoped delivery</span>
              <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#a9d847]" /> India-based company</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem]">
            <div className="absolute -inset-5 rounded-[2.2rem] border border-white/10" />
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/15 bg-[#102b4c] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.28)] sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#8de0e4]">Your support operation</p>
                  <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">One plan. Clear ownership.</h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#a9d847] text-[#09213e]">
                  <Headphones size={22} aria-hidden="true" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                  <PhoneCall size={21} className="text-[#8de0e4]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-white">Voice support</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Inbound & outbound calls</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                  <Mail size={21} className="text-[#a9d847]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-white">Email & queries</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Customer communication</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                  <ShoppingBag size={21} className="text-[#a9d847]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-white">Order operations</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Status, delivery & returns</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                  <ClipboardCheck size={21} className="text-[#8de0e4]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-white">Back office</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Admin & process support</p>
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-[#8de0e4]/20 bg-[#0a3c57]/55 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8de0e4]">How we approach a project</p>
                <div className="mt-4 flex items-center gap-2">
                  {["Understand", "Plan", "Mobilise", "Review"].map((item, index) => (
                    <div key={item} className="flex min-w-0 flex-1 items-center gap-2">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#a9d847] text-xs font-bold text-[#09213e]">{index + 1}</div>
                      <span className="hidden text-xs font-medium text-slate-200 sm:inline">{item}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-5 text-slate-400">The delivery plan is agreed before recruitment, training or launch commitments are made.</p>
              </div>
            </div>
            <p className="relative mt-5 text-center text-xs leading-5 text-slate-400">
              Illustrative service model. Specific channels, staffing and operating hours are confirmed per project.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:gap-10 lg:py-8">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#e9f8f8] p-2.5 text-[#087f91]"><Users size={20} /></div>
            <div><h2 className="text-sm font-bold text-[#10233f]">Human-led by design</h2><p className="mt-1 text-sm leading-6 text-slate-500">Real people following agreed processes and customer-care standards.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#f1f7e5] p-2.5 text-[#648e16]"><Workflow size={20} /></div>
            <div><h2 className="text-sm font-bold text-[#10233f]">Scope before promises</h2><p className="mt-1 text-sm leading-6 text-slate-500">Capacity, coverage, pricing and timelines checked before commitment.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#edf2fa] p-2.5 text-[#294b78]"><BadgeCheck size={20} /></div>
            <div><h2 className="text-sm font-bold text-[#10233f]">Clear accountability</h2><p className="mt-1 text-sm leading-6 text-slate-500">Responsibilities, escalation and reporting defined in the project plan.</p></div>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Customer support & back-office services</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#10233f] sm:text-4xl lg:text-[2.7rem]">
                The right support for the moments that matter to your customers.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Start with a defined workflow or explore a wider support requirement. The final service mix is agreed around your customer journey, workload and operating model.
              </p>
            </div>
            <a href="#project-enquiry" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#087f91] transition hover:text-[#075c69]">
              Scope a service requirement <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-11 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.number} className="group rounded-[1.35rem] border border-slate-200 bg-white p-6 shadow-[0_3px_14px_rgba(15,35,63,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#9ad8dc] hover:shadow-[0_20px_45px_rgba(15,35,63,0.08)] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.16em] text-slate-400">{service.number}</span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf7f7] text-[#087f91] transition group-hover:bg-[#d9f2f3]">
                      <Icon size={21} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#10233f]">{service.title}</h3>
                  <p className="mt-3 min-h-[5.5rem] text-sm leading-7 text-slate-600">{service.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.examples.map((example) => (
                      <span key={example} className="rounded-full bg-[#f1f5f9] px-3 py-1.5 text-xs font-medium text-slate-600">{example}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="industries" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Where we can help</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#10233f] sm:text-4xl">Support shaped around the way your industry works.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">These are the sectors we are prioritising for project discussions. The exact work, systems and delivery requirements are assessed individually.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <article key={industry.title} className="rounded-2xl border border-slate-200 bg-[#f9fbfd] p-5 transition hover:border-[#9ad8dc] hover:bg-white hover:shadow-lg">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf7f7] text-[#087f91]"><Icon size={20} aria-hidden="true" /></div>
                  <h3 className="mt-5 text-base font-bold text-[#10233f]">{industry.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{industry.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#eaf4f4] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative flex flex-col justify-center overflow-hidden bg-[#0b2947] p-7 text-white sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border-[42px] border-[#0fb5c1]/15" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8de0e4]">Start with a focused pilot</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Considering a 10–20 seat support pilot?</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                Tell us what your customers need, when they need it and how much work is expected. We will review the operational requirements and determine whether a pilot can be planned responsibly.
              </p>
              <a href="#project-enquiry" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#a9d847] px-5 py-3 text-sm font-bold text-[#09213e] transition hover:bg-[#b9e85b]">
                Discuss your pilot <ArrowRight size={17} />
              </a>
            </div>
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">What we assess before confirming</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#10233f]">A practical mobilisation checklist.</h3>
            <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {pilotItems.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d9efad] text-[#42650d]"><Check size={14} /></span>
                  <span className="text-sm leading-6 text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-[#cbdedd] pt-5 text-xs leading-5 text-slate-500">
              Pilot size, recruitment, training and go-live dates are subject to feasibility and are not represented as an already deployed team.
            </p>
          </div>
        </div>
      </section>

      <section id="delivery" className="scroll-mt-28 bg-[#071a33] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8de0e4]">A clear path from brief to launch</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">A delivery plan before a delivery promise.</h2>
            <p className="mt-4 text-base leading-7 text-slate-300">We do not assume every enquiry is operationally suitable. Each project moves through scope, feasibility and written agreement before mobilisation begins.</p>
          </div>
          <div className="relative mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {delivery.map((item, index) => (
              <article key={item.step} className="relative rounded-2xl border border-white/10 bg-white/[0.045] p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#8de0e4]">{item.step}</span>
                  <span className="h-2 w-2 rounded-full bg-[#a9d847]" />
                </div>
                <h3 className="mt-7 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
                {index < delivery.length - 1 && <div className="absolute -right-3 top-8 z-10 hidden h-6 w-6 items-center justify-center rounded-full bg-[#a9d847] text-[#09213e] xl:flex"><ArrowRight size={13} /></div>}
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#8de0e4]/20 bg-[#0b2947] p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 shrink-0 text-[#8de0e4]" size={22} />
                <div>
                  <h3 className="font-semibold text-white">Data handling is part of project design.</h3>
                  <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-300">Access, confidentiality, data categories, retention and security responsibilities must be reviewed and agreed before operational access is granted. Please do not send customer personal data, passwords or live credentials with an initial enquiry.</p>
                </div>
              </div>
              <a href="#project-enquiry" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#a9d847] hover:text-white">Discuss requirements <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Operating discipline</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#10233f] sm:text-4xl">The controls are agreed before the work begins.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">A support operation needs more than people answering calls. These are the operating areas we expect to define with each client and document in the project plan.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {operatingControls.map((control, index) => (
              <article key={control.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="text-xs font-bold tracking-[0.16em] text-[#087f91]">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-[#10233f]">{control.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{control.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SpsFaqAccordion />

      <section id="leadership" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Leadership</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#10233f] sm:text-4xl">Direct leadership. Clear ownership.</h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-600">SPS Nexus Tech is led by its founders. Client requirements, people planning and project readiness are reviewed with leadership involvement.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="flex flex-col gap-5 rounded-[1.6rem] border border-slate-200 bg-[#f8fafc] p-5 sm:flex-row sm:items-center sm:p-6">
              <img
                src="/images/abhishek-shukla-leadership-full.webp"
                alt="Abhishek Shukla"
                width={384}
                height={426}
                loading="lazy"
                className="h-52 w-full shrink-0 rounded-2xl border border-slate-200 bg-white object-contain sm:h-48 sm:w-40"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Founder</p>
                <h3 className="mt-2 text-xl font-semibold text-[#10233f]">Abhishek Shukla</h3>
                <p className="mt-1 text-sm font-semibold text-[#087f91]">Founder, Director &amp; CEO</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">Leads company direction, client relationships and business development, bringing 7+ years of personal experience across customer experience and operations.</p>
              </div>
            </article>
            <article className="flex flex-col gap-5 rounded-[1.6rem] border border-slate-200 bg-[#f8fafc] p-5 sm:flex-row sm:items-center sm:p-6">
              <img
                src="https://wmntszoaeernhtogiqal.supabase.co/storage/v1/object/public/company-media/U82200DL2026PTC473526/photo-a0669ecee69741e197e90a9c3c43c366.webp"
                alt="Abhay Shukla"
                width={848}
                height={1264}
                loading="lazy"
                className="h-52 w-full shrink-0 rounded-2xl border border-slate-200 bg-white object-cover sm:h-48 sm:w-40"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Co-founder</p>
                <h3 className="mt-2 text-xl font-semibold text-[#10233f]">Abhay Shukla</h3>
                <p className="mt-1 text-sm font-semibold text-[#087f91]">Co-Founder, Director &amp; CHRO</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">Leads people strategy, HR, talent planning and workplace development to support project-specific team mobilisation.</p>
              </div>
            </article>
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">The experience stated above refers to the founder’s professional background, not the operating history of SPS Nexus Tech Private Limited.</p>
        </div>
      </section>

      <section id="company" className="scroll-mt-28 border-y border-slate-200 bg-[#f0f5f8] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Corporate information</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#10233f] sm:text-4xl">SPS Nexus Tech Private Limited</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">An India-based company focused on human-led customer support, contact centre and back-office outsourcing project opportunities.</p>
            <p className="mt-5 text-sm font-medium text-[#10233f]">Human Connections. Smarter Support. Stronger Businesses.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><p className="text-xs font-semibold uppercase tracking-[0.13em] text-slate-400">Corporate identity number</p><p className="mt-2 font-semibold text-[#10233f]">U82200DL2026PTC473526</p></div>
              <div><p className="text-xs font-semibold uppercase tracking-[0.13em] text-slate-400">Incorporated</p><p className="mt-2 font-semibold text-[#10233f]">21 December 2026</p></div>
              <div><p className="text-xs font-semibold uppercase tracking-[0.13em] text-slate-400">Registered location</p><p className="mt-2 inline-flex items-center gap-2 font-semibold text-[#10233f]"><MapPin size={16} className="text-[#087f91]" /> New Delhi, Delhi, India</p></div>
              <div><p className="text-xs font-semibold uppercase tracking-[0.13em] text-slate-400">Enquiries</p><a href="mailto:abhishek@iabhishekshukla.com" className="mt-2 inline-flex items-center gap-2 font-semibold text-[#087f91] hover:underline"><Mail size={16} /> Email the company</a></div>
            </div>
            <p className="mt-6 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-500">Company identity details are provided for transparency. Project availability and delivery commitments are confirmed separately for each requirement.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#071a33] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div className="lg:sticky lg:top-32">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8de0e4]">Start a conversation</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Tell us what your customers need.</h2>
              <p className="mt-5 text-base leading-7 text-slate-300">Share a brief outline of your requirement. We will use it to understand the scope and whether a project discussion is appropriate.</p>
              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <Mail size={19} className="mt-0.5 text-[#8de0e4]" />
                  <div><p className="text-xs uppercase tracking-[0.13em] text-slate-400">Business enquiries</p><a href="mailto:abhishek@iabhishekshukla.com" className="mt-1 inline-block font-semibold text-white hover:text-[#8de0e4]">abhishek@iabhishekshukla.com</a></div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={19} className="mt-0.5 text-[#a9d847]" />
                  <div><p className="text-xs uppercase tracking-[0.13em] text-slate-400">Company location</p><p className="mt-1 font-semibold text-white">New Delhi, India</p></div>
                </div>
              </div>
              <p className="mt-8 text-xs leading-5 text-slate-500">Please do not include passwords, system credentials or customer personal data in this initial enquiry.</p>
            </div>
            <div id="project-enquiry" className="scroll-mt-28">
              <SpsBpoEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#041225] px-5 py-8 text-slate-400 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/sps-nexus-tech-private-limited-logo.webp"
              alt="SPS Nexus Tech Private Limited"
              width={500}
              height={300}
              className="h-[56px] w-[94px] object-contain"
            />
            <div><p className="text-sm font-semibold text-white">SPS Nexus Tech Pvt. Ltd.</p><p className="mt-1 text-xs">© {new Date().getFullYear()} All rights reserved.</p></div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <a href="/privacy" className="transition hover:text-white">Privacy</a>
            <a href="/terms" className="transition hover:text-white">Terms</a>
            <a href="mailto:abhishek@iabhishekshukla.com" className="transition hover:text-white">Contact</a>
            <a href="/" className="transition hover:text-white">Founder profile</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
