"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle, Mail, ShieldCheck } from "lucide-react";

export default function SpsBpoEnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      website: String(data.get("website") ?? ""),
      market: String(data.get("market") ?? ""),
      timeZone: String(data.get("timeZone") ?? ""),
      teamSize: String(data.get("teamSize") ?? ""),
      startWindow: String(data.get("startWindow") ?? ""),
      service: String(data.get("service") ?? ""),
      details: String(data.get("details") ?? ""),
      companyFax: String(data.get("companyFax") ?? ""),
      consent: data.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/customer-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { ok?: boolean; message?: string; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "We couldn't send your enquiry. Please try again.");
      }
      form.reset();
      setStatus({ kind: "success", message: result.message || "Thank you. Your enquiry has been sent." });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please email us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[#dfe7e2] bg-white px-4 py-3.5 text-sm text-[#10243b] outline-none transition placeholder:text-[#9aa7af] focus:border-[#1597a4] focus:ring-4 focus:ring-[#1597a4]/10 disabled:cursor-not-allowed disabled:bg-[#f5f7f5]";
  const labelClass = "block text-sm font-semibold text-[#243b58]";

  return (
    <div className="rounded-[1.7rem] border border-[#e1e9e4] bg-white p-5 text-left shadow-[0_24px_70px_rgba(0,0,0,0.18)] sm:p-8">
      <div className="flex items-start justify-between gap-4 border-b border-[#edf1ee] pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087f91]">Project enquiry</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-[#10243b] sm:text-3xl">Let’s scope the right support model.</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#667789]">Share the essentials. We’ll review the requirement and respond to the business email you provide.</p>
        </div>
        <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#edf7f5] text-[#087f91] sm:flex"><Mail size={20} /></div>
      </div>

      <form className="mt-7 grid gap-x-5 gap-y-5 sm:grid-cols-2" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="sps-name" className={labelClass}>Your name *</label>
          <input id="sps-name" name="name" required autoComplete="name" maxLength={120} className={fieldClass} placeholder="Full name" disabled={submitting} />
        </div>
        <div>
          <label htmlFor="sps-email" className={labelClass}>Business email *</label>
          <input id="sps-email" name="email" type="email" required autoComplete="email" maxLength={254} className={fieldClass} placeholder="you@company.com" disabled={submitting} />
        </div>
        <div>
          <label htmlFor="sps-company" className={labelClass}>Company name *</label>
          <input id="sps-company" name="company" required autoComplete="organization" maxLength={160} className={fieldClass} placeholder="Company or organisation" disabled={submitting} />
        </div>
        <div>
          <label htmlFor="sps-website" className={labelClass}>Company website</label>
          <input id="sps-website" name="website" type="url" autoComplete="url" maxLength={240} className={fieldClass} placeholder="https://company.com" disabled={submitting} />
        </div>
        <div>
          <label htmlFor="sps-market" className={labelClass}>Primary market *</label>
          <select id="sps-market" name="market" required defaultValue="" className={fieldClass} disabled={submitting}>
            <option value="" disabled>Choose a market…</option>
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Canada</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-time-zone" className={labelClass}>Required coverage time zone</label>
          <select id="sps-time-zone" name="timeZone" defaultValue="" className={fieldClass} disabled={submitting}>
            <option value="">Not decided yet</option>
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
          <select id="sps-team-size" name="teamSize" defaultValue="" className={fieldClass} disabled={submitting}>
            <option value="">Not decided yet</option>
            <option>1 to 5 people</option>
            <option>6 to 10 people</option>
            <option>10 to 20 people</option>
            <option>More than 20 people</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-start-window" className={labelClass}>Preferred start window</label>
          <select id="sps-start-window" name="startWindow" defaultValue="" className={fieldClass} disabled={submitting}>
            <option value="">Still exploring</option>
            <option>Within 30 days</option>
            <option>1 to 3 months</option>
            <option>More than 3 months</option>
            <option>To be discussed</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sps-service" className={labelClass}>Service you are exploring *</label>
          <select id="sps-service" name="service" required defaultValue="" className={fieldClass} disabled={submitting}>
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
          <textarea id="sps-details" name="details" required minLength={10} maxLength={3000} rows={4} className={fieldClass} placeholder="What work would you like to outsource? Include the customer type, key tasks and any important requirements. Please do not include customer personal data or credentials." disabled={submitting} />
          <p className="mt-2 text-xs text-[#819092]">Please do not include passwords, system credentials or customer personal data.</p>
        </div>

        <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="sps-company-fax">Leave this field empty</label>
          <input id="sps-company-fax" name="companyFax" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-xs leading-5 text-[#667789]">
            <input name="consent" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#087f91]" disabled={submitting} />
            <span>I agree that SPS Nexus Tech may use these details to respond to this business enquiry. See the <a href="/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#087f91] underline">Privacy Policy</a>.</span>
          </label>
        </div>

        <div className="sm:col-span-2">
          <button type="submit" disabled={submitting} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#09213e] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#12395f] disabled:cursor-wait disabled:opacity-70 sm:w-auto">
            {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Sending enquiry…</> : <>Send project enquiry <ArrowUpRight size={16} /></>}
          </button>
        </div>

        {status && (
          <div role="status" aria-live="polite" className={`sm:col-span-2 rounded-xl border px-4 py-3 text-sm leading-6 ${status.kind === "success" ? "border-[#c9e6d3] bg-[#f0f8f2] text-[#245b38]" : "border-[#f0d2cb] bg-[#fff6f3] text-[#9a3829]"}`}>
            {status.message}
            {status.kind === "error" && <> <a href="mailto:abhishek@iabhishekshukla.com" className="font-bold underline">Email us directly</a>.</>}
          </div>
        )}
      </form>

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#f1f6f3] p-4">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#087f91]" />
        <p className="text-xs leading-5 text-[#667789]">Your enquiry is sent to the designated SPS Nexus Tech business inbox through the configured email service. The website does not currently maintain a separate CRM database. We use your details to respond to your request and manage the related business conversation. Please do not submit sensitive customer records or system credentials.</p>
      </div>
      <p className="mt-5 text-sm text-[#7a8996]">Prefer to write directly? <a href="mailto:abhishek@iabhishekshukla.com" className="font-semibold text-[#087f91] hover:underline">abhishek@iabhishekshukla.com</a></p>
    </div>
  );
}
