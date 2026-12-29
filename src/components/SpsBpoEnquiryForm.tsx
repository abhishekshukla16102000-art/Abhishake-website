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
      "Website: " + field("website"),
      "Country / time zone: " + field("country"),
      "Role: " + field("role"),
      "",
      "Project outline",
      "Service required: " + field("service"),
      "Estimated volume: " + field("volume"),
      "Working hours / languages: " + field("coverage"),
      "Target start window: " + field("startDate"),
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
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#10233f] outline-none transition placeholder:text-slate-400 focus:border-[#1597a4] focus:ring-4 focus:ring-[#1597a4]/10";
  const labelClass = "block text-sm font-semibold text-[#243b58]";

  return (
    <div className="rounded-[1.6rem] border border-slate-200 bg-white p-5 text-left shadow-[0_24px_70px_rgba(0,0,0,0.18)] sm:p-8">
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Project enquiry</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#10233f] sm:text-3xl">Share your requirement</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">A short brief helps us understand the work, expected volume and operating requirements.</p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf7f7] text-[#087f91]"><Mail size={20} /></div>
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
          <label htmlFor="sps-country" className={labelClass}>Country / time zone</label>
          <input id="sps-country" name="country" className={fieldClass} placeholder="United States / ET" />
        </div>
        <div>
          <label htmlFor="sps-role" className={labelClass}>Your role</label>
          <input id="sps-role" name="role" className={fieldClass} placeholder="Operations Director" />
        </div>
        <div>
          <label htmlFor="sps-service" className={labelClass}>Service required *</label>
          <select id="sps-service" name="service" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Choose a service…</option>
            <option>Inbound call handling</option>
            <option>Outbound calling</option>
            <option>Customer email / query support</option>
            <option>E-commerce and order support</option>
            <option>Back-office operations</option>
            <option>Multiple BPO services</option>
            <option>Not sure yet / need guidance</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-volume" className={labelClass}>Estimated volume</label>
          <input id="sps-volume" name="volume" className={fieldClass} placeholder="Calls, emails or cases per day/month" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sps-coverage" className={labelClass}>Working hours, time zone and languages</label>
          <input id="sps-coverage" name="coverage" className={fieldClass} placeholder="e.g. Mon–Fri, 9am–6pm ET, English" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sps-details" className={labelClass}>Briefly describe the project *</label>
          <textarea id="sps-details" name="details" required rows={4} className={fieldClass} placeholder="What work would you like to outsource? Include the customer type, key tasks and any important requirements. Please do not include personal customer data or credentials." />
        </div>
        <div>
          <label htmlFor="sps-start" className={labelClass}>Target start window</label>
          <input id="sps-start" name="startDate" className={fieldClass} placeholder="e.g. March 2027 / flexible" />
        </div>
        <div className="flex items-end">
          <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#09213e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#12395f]">
            Open enquiry email draft <ArrowUpRight size={16} />
          </button>
        </div>
      </form>

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#f2f7f8] p-4">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#087f91]" />
        <p className="text-xs leading-5 text-slate-600">Selecting the button opens your email application with a draft. Review it and press Send in your email app. This form opens a draft in your email application. It does not send or store your information automatically.</p>
      </div>
      <p className="mt-5 text-sm text-slate-500">Prefer to write directly? <a href="mailto:abhishek@iabhishekshukla.com" className="font-semibold text-[#087f91] hover:underline">abhishek@iabhishekshukla.com</a></p>
    </div>
  );
}
