"use client";

import type { FormEvent } from "react";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";

export default function SpsBpoEnquiryForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const field = (name: string) => String(formData.get(name) ?? "").trim();
    const subject = encodeURIComponent("BPO / Customer Support Project Enquiry | SPS Nexus Tech");
    const body = encodeURIComponent([
      "Hello SPS Nexus Tech,",
      "",
      "I would like to discuss a customer support / BPO project.",
      "",
      "Contact details",
      "Name: " + field("name"),
      "Business email: " + field("email"),
      "Company: " + field("company"),
      "Company website: " + field("website"),
      "Country / market: " + field("market"),
      "Primary coverage time zone: " + field("country"),
      "",
      "Project outline",
      "Service required: " + field("service"),
      "",
      "Approximate team size: " + field("teamSize"),
      "Preferred start window: " + field("startWindow"),
      "",
      "Project details:",
      field("details"),
      "",
      "Regards,",
      field("name"),
    ].join("\n"));

    window.location.href = "mailto:abhishek@iabhishekshukla.com?subject=" + subject + "&body=" + body;
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[#dfe7e2] bg-white px-4 py-3.5 text-sm text-[#10243b] outline-none transition placeholder:text-[#9aa7af] focus:border-[#1597a4] focus:ring-4 focus:ring-[#1597a4]/10";
  const labelClass = "block text-sm font-semibold text-[#243b58]";

  return (
    <div className="rounded-[1.7rem] border border-[#e1e9e4] bg-white p-5 text-left shadow-[0_24px_70px_rgba(0,0,0,0.18)] sm:p-8">
      <div className="flex items-start justify-between gap-4 border-b border-[#edf1ee] pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Project enquiry</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-[#10243b] sm:text-3xl">Let’s scope the right support model.</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#667789]">Share the essentials. We’ll use them to understand service fit, likely team profile and coverage before discussing a proposal.</p>
        </div>
        <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#edf7f5] text-[#087f91] sm:flex"><Mail size={20} /></div>
      </div>

      <form className="mt-7 grid gap-x-5 gap-y-5 sm:grid-cols-2" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="sps-name" className={labelClass}>Your name *</label>
          <input id="sps-name" name="name" required autoComplete="name" className={fieldClass} placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="sps-email" className={labelClass}>Business email *</label>
          <input id="sps-email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="sps-company" className={labelClass}>Company name *</label>
          <input id="sps-company" name="company" required autoComplete="organization" className={fieldClass} placeholder="Company or organisation" />
        </div>
        <div>
          <label htmlFor="sps-website" className={labelClass}>Company website</label>
          <input id="sps-website" name="website" type="url" className={fieldClass} placeholder="https://company.com" />
        </div>
        <div>
          <label htmlFor="sps-market" className={labelClass}>Your country / market</label>
          <select id="sps-market" name="market" defaultValue="" className={fieldClass}>
            <option value="">Choose a market…</option>
            <option>United States</option>
            <option>Canada</option>
            <option>United Kingdom</option>
            <option>Other / multiple markets</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-country" className={labelClass}>Primary coverage time zone</label>
          <select id="sps-country" name="country" defaultValue="" className={fieldClass}>
            <option value="">Choose a time zone…</option>
            <option>United States, Eastern</option>
            <option>United States, Central</option>
            <option>United States, Mountain</option>
            <option>United States, Pacific</option>
            <option>Canada, Atlantic</option>
            <option>Canada, Eastern</option>
            <option>Canada, Central</option>
            <option>Canada, Mountain</option>
            <option>Canada, Pacific</option>
            <option>United Kingdom</option>
            <option>Multiple / flexible</option>
            <option>To be discussed</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-team-size" className={labelClass}>Approximate team size</label>
          <select id="sps-team-size" name="teamSize" defaultValue="" className={fieldClass}>
            <option value="">Not decided yet</option>
            <option>1 to 5 people</option>
            <option>6 to 10 people</option>
            <option>10 to 20 people</option>
            <option>More than 20 people</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-start-window" className={labelClass}>Preferred start window</label>
          <select id="sps-start-window" name="startWindow" defaultValue="" className={fieldClass}>
            <option value="">Still exploring</option>
            <option>Within 30 days</option>
            <option>1 to 3 months</option>
            <option>More than 3 months</option>
            <option>To be discussed</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-service" className={labelClass}>Service you are exploring *</label>
          <select id="sps-service" name="service" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Choose a service…</option>
            <option>Inbound call handling</option>
            <option>Outbound calling</option>
            <option>Customer email / query support</option>
            <option>E-commerce and order support</option>
            <option>Back-office operations</option>
            <option>Multiple services</option>
            <option>Not sure yet / need guidance</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sps-details" className={labelClass}>A brief outline of your requirement *</label>
          <textarea id="sps-details" name="details" required rows={4} className={fieldClass} placeholder="What work would you like to outsource? Include the customer type, key tasks and any important requirements. Please do not include customer personal data or credentials." />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#09213e] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#12395f] sm:w-auto">
            Open pre-filled email draft <ArrowUpRight size={16} />
          </button>
        </div>
      </form>

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#f1f6f3] p-4">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#087f91]" />
        <p className="text-xs leading-5 text-[#667789]">This website does not submit or store your enquiry. It prepares an email draft in your email application; review it and press Send to reach our team. If no email application opens, write directly to <a href="mailto:abhishek@iabhishekshukla.com" className="font-semibold text-[#087f91] underline">abhishek@iabhishekshukla.com</a>.</p>
      </div>
      <p className="mt-5 text-sm text-[#7a8996]">Prefer to write directly? <a href="mailto:abhishek@iabhishekshukla.com" className="font-semibold text-[#087f91] hover:underline">abhishek@iabhishekshukla.com</a></p>
    </div>
  );
}
