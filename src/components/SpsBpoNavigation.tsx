"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "How we work", href: "#delivery" },
  { label: "FAQs", href: "#faq" },
  { label: "Leadership", href: "#leadership" },
  { label: "Company", href: "#company" },
];

export default function SpsBpoNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a href="/" aria-label="SPS Nexus Tech home" className="flex shrink-0 items-center">
          <img
            src="/sps-nexus-tech-private-limited-logo.webp"
            alt="SPS Nexus Tech Private Limited"
            width={500}
            height={300}
            className="h-[64px] w-[112px] object-contain sm:h-[72px] sm:w-[124px] lg:h-[78px] lg:w-[130px]"
          />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:gap-6 xl:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-[#087f91]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href="#project-enquiry"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09213e] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#12395f] sm:px-5"
          >
            <span className="hidden sm:inline">Discuss a project</span>
            <span className="sm:hidden">Enquire</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <div className="relative xl:hidden">
            <button
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="sps-mobile-navigation"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#10233f] transition hover:bg-slate-50"
            >
              {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
            {open && (
              <nav
                id="sps-mobile-navigation"
                aria-label="Mobile navigation"
                className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(19rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_55px_rgba(15,35,63,0.18)]"
              >
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#edf7f7] hover:text-[#087f91]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#project-enquiry"
                  onClick={() => setOpen(false)}
                  className="mt-1 flex items-center justify-between rounded-xl bg-[#09213e] px-4 py-3 text-sm font-semibold text-white"
                >
                  Request a project discussion <ArrowUpRight size={16} />
                </a>
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
