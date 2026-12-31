"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    number: "01",
    question: "What is customer support outsourcing from India?",
    answer: "Customer support outsourcing from India means a business works with an India-based service provider to handle agreed customer-facing or related operational tasks. Depending on the project, this may include inbound calls, customer email, order and delivery enquiries, appointment follow-ups and defined back-office workflows. The channels, staffing, service hours, training, quality measures and data-access arrangements should be agreed before delivery begins.",
  },
  {
    number: "12",
    question: "Which services can SPS Nexus Tech discuss?",
    answer: "We can assess inbound and outbound calling, customer email and query handling, e-commerce and order support, appointment follow-ups, and project-defined back-office work. The final scope depends on your workflow and requirements.",
  },
  {
    number: "02",
    question: "Do you have a ready-to-deploy team today?",
    answer: "Team mobilisation is project-specific. We do not represent that a large ready-to-deploy team is already in place. After scope, commercial terms and requirements are agreed, recruitment and training can be planned. Team size and start dates are confirmed only after feasibility and readiness checks.",
  },
  {
    number: "03",
    question: "Can you work with businesses in the US, UK and Canada?",
    answer: "We welcome project enquiries from businesses in the United States, United Kingdom and Canada. Required time-zone coverage, language needs, systems access, applicable data-protection obligations and commercial feasibility are reviewed before confirming delivery.",
  },
  {
    number: "04",
    question: "Can we start with a 10 to 20 seat pilot?",
    answer: "A 10 to 20 seat pilot can be discussed. The practical team size, recruitment plan, operating hours and launch timeline depend on the workload, role profile and feasibility review. A pilot is not confirmed until the delivery plan is agreed in writing.",
  },
  {
    number: "05",
    question: "How is project pricing decided?",
    answer: "Pricing depends on the work type, expected volume, staffing profile, operating hours, training, systems, quality requirements and contract duration. A proposal is prepared after the requirement is understood.",
  },
  {
    number: "06",
    question: "What should I include in my first enquiry?",
    answer: "A short summary of your company, the service you want to outsource, expected calls or cases, required working hours and your preferred start window is enough. Do not send customer personal data, passwords or live system credentials in an initial enquiry.",
  },
  {
    number: "07",
    question: "How do you approach client data and system access?",
    answer: "Before any live customer data or production-system access is provided, the project must have written agreement on confidentiality, access permissions, approved systems, data boundaries, incident contacts and exit or deletion responsibilities. Specific privacy and cross-border requirements are reviewed for each engagement.",
  },
  {
    number: "08",
    question: "Do you hold ISO 27001 or SOC 2 certification?",
    answer: "SPS Nexus Tech does not currently claim ISO 27001 or SOC 2 certification. If a specific certification or control is mandatory for your procurement process, please raise it during discovery so we can assess fit transparently before making any commitment.",
  },
  {
    number: "09",
    question: "How can SPS Nexus Tech plan customer support for US time zones?",
    answer: "We assess the required Eastern, Central, Mountain or Pacific service window, expected workload, staffing, daylight-saving changes and escalation coverage. Exact shifts and service levels are confirmed only after feasibility review and written agreement. We do not promise existing 24/7 coverage.",
  },
  {
    number: "10",
    question: "Can you scope customer service outsourcing around UK GMT and BST hours?",
    answer: "UK coverage is assessed around the requested working hours, GMT/BST seasonal changes, handovers, public-holiday expectations and the staffing plan. Any final schedule and service levels must be documented in the project scope before launch.",
  },
  {
    number: "11",
    question: "Can SPS Nexus Tech support Canadian time zones and French-language requirements?",
    answer: "We can assess Eastern, Central, Mountain and Pacific coverage requirements for a proposed project. French-language or Quebec-specific work is considered separately and is included only when qualified language capability, staffing and applicable operating requirements are verified and agreed. We do not currently promise bilingual coverage as a standard service.",
  },
];

export default function SpsFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d8e8e2] bg-[#f0f7f4] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">
            <MessageCircleQuestion size={14} aria-hidden="true" />
            Common questions
          </div>
          <h2 className="mt-6 max-w-md text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl">
            The details worth knowing before you begin.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#667789] sm:text-base">
            A few clear answers about service scope, project mobilisation, pilot planning and how we assess requirements.
          </p>
          <a href="#project-enquiry" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#087f91] transition hover:text-[#075b67]">
            Have another question? Talk to us <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-[#e4ebe6] border-y border-[#e4ebe6]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = "sps-faq-answer-" + index;
            return (
              <article key={faq.number}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center gap-4 py-5 text-left sm:py-6"
                >
                  <span className={isOpen ? "hidden text-xs font-bold tracking-[0.16em] text-[#087f91] sm:block" : "hidden text-xs font-bold tracking-[0.16em] text-[#9aa8b2] sm:block"}>{faq.number}</span>
                  <span className="flex-1 text-sm font-semibold leading-6 text-[#14283f] sm:text-base">{faq.question}</span>
                  <span className={isOpen ? "flex h-9 w-9 shrink-0 rotate-180 items-center justify-center rounded-full bg-[#a8d544] text-[#17324a] transition-transform" : "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce5df] text-[#587084] transition-transform"}>
                    <ChevronDown size={18} aria-hidden="true" />
                  </span>
                </button>
                <div id={panelId} hidden={!isOpen} className="pb-6 sm:pb-7">
                  <div className="border-l-2 border-[#a8d544] pl-4 sm:ml-10">
                    <p className="max-w-2xl text-sm leading-7 text-[#667789]">{faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
