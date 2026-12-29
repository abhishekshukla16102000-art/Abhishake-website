"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    number: "01",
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
    question: "Can you work with businesses in the US and UK?",
    answer: "We welcome project enquiries from businesses in the US and UK. Required time-zone coverage, language needs, systems access, data-protection obligations and commercial feasibility are reviewed before confirming delivery.",
  },
  {
    number: "04",
    question: "Can we start with a 10–20 seat pilot?",
    answer: "A 10–20 seat pilot can be discussed. The practical team size, recruitment plan, operating hours and launch timeline depend on the workload, role profile and feasibility review. A pilot is not confirmed until the delivery plan is agreed in writing.",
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
];

export default function SpsFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-28 bg-[#071a33] px-5 py-20 text-white sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8de0e4]/20 bg-[#8de0e4]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8de0e4]">
            <MessageCircleQuestion size={14} aria-hidden="true" />
            Common questions
          </div>
          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Clear answers before the first conversation.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
            Details about team mobilisation, international enquiries, pilot planning and the information needed to assess a project.
          </p>
          <a href="#project-enquiry" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#a9d847] transition hover:text-white">
            Still have a question? Talk to us <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = "sps-faq-answer-" + index;
            const articleClass = isOpen
              ? "overflow-hidden rounded-2xl border border-[#8de0e4]/40 bg-white/[0.075] transition-colors"
              : "overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition-colors hover:border-white/20";
            const numberClass = isOpen ? "text-[#8de0e4]" : "text-slate-500";
            const buttonClass = isOpen
              ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#a9d847] bg-[#a9d847] text-[#09213e] transition-all rotate-180"
              : "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-all";

            return (
              <article key={faq.number} className={articleClass}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span className={"hidden text-xs font-bold tracking-[0.16em] sm:block " + numberClass}>{faq.number}</span>
                  <span className="flex-1 text-sm font-semibold leading-6 text-white sm:text-base">{faq.question}</span>
                  <span className={buttonClass}>
                    <ChevronDown size={18} aria-hidden="true" />
                  </span>
                </button>
                <div id={panelId} hidden={!isOpen} className="px-5 pb-6 sm:px-6 sm:pb-7">
                  <div className="border-l-2 border-[#8de0e4]/70 pl-4 sm:ml-10">
                    <p className="max-w-2xl text-sm leading-7 text-slate-300">{faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
          <p className="px-2 pt-3 text-xs leading-5 text-slate-500">Project scope, staffing, security requirements and delivery commitments are confirmed individually before work begins.</p>
        </div>
      </div>
    </section>
  );
}
