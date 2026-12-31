"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Markets", href: "#markets" },
  { label: "Founder & consulting", href: "#founder-credibility" },
  { label: "Credentials", href: "#credentials" },
  { label: "Industries", href: "#industries" },
  { label: "Buyer guide", href: "#buyer-journey" },
  { label: "Pilot", href: "#pilot" },
  { label: "How we work", href: "#delivery" },
  { label: "Delivery standards", href: "#delivery-governance" },
  { label: "Data handling", href: "#data-handling" },
  { label: "FAQs", href: "#faq" },
  { label: "Leadership", href: "#leadership" },
  { label: "Company", href: "#company" },
];

export default function SpsBpoNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4ebe6] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="/" aria-label="SPS Nexus Tech Private Limited home" className="flex min-w-0 shrink-0 items-center gap-2.5 py-2">
          <img
            src="/sps-nexus-symbol.svg"
            alt=""
            aria-hidden="true"
            width={52}
            height={46}
            className="h-[38px] w-[44px] shrink-0 object-contain sm:h-[46px] sm:w-[52px]"
          />
          <span className="flex min-w-0 flex-col leading-none text-[#10243b]">
            <span className="whitespace-nowrap text-[10px] font-extrabold tracking-[0.075em] sm:text-[12px] md:text-[13px]">SPS NEXUS TECH</span>
            <span className="mt-1 text-[9px] font-bold tracking-[0.22em] text-[#536779] sm:text-[10px]">PVT LTD</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-4 2xl:flex 2xl:gap-6">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="whitespace-nowrap text-[13px] font-semibold text-[#506174] transition hover:text-[#087f91]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href="#project-enquiry"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09213e] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#12395f] sm:px-5"
          >
            <span className="hidden sm:inline">Discuss a project</span>
            <span className="sm:hidden">Enquire</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <div className="relative 2xl:hidden">
            <button
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="sps-mobile-navigation"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dce5df] bg-white text-[#10243b] transition hover:bg-[#f1f6f3]"
            >
              {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
            {open && (
              <nav
                id="sps-mobile-navigation"
                aria-label="Mobile navigation"
                className="absolute right-0 top-[calc(100%+0.75rem)] z-50 max-h-[70vh] w-[min(20rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-[#dce5df] bg-white p-2 shadow-[0_20px_55px_rgba(15,35,63,0.18)]"
              >
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#506174] transition hover:bg-[#edf7f5] hover:text-[#087f91]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#project-enquiry"
                  onClick={() => setOpen(false)}
                  className="mt-1 flex items-center justify-between rounded-xl bg-[#09213e] px-4 py-3 text-sm font-semibold text-white"
                >
                  Discuss a project <ArrowUpRight size={16} />
                </a>
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
