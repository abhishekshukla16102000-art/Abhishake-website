"use client";

import { useState, type FormEvent } from "react";

export default function SpsBpoEnquiryForm() {
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setSubmitted(false);
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const field = (name: string) => String(formData.get(name) ?? "").trim();

    try {
      const response = await fetch("/api/crm/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: field("name"),
          email: field("email"),
          company: field("company"),
          website: field("website"),
          country: field("country"),
          role: field("role"),
          service: field("service"),
          volume: field("volume"),
          coverage: field("coverage"),
          details: field("details"),
          startDate: field("startDate"),
          contactPermission: formData.get("contactPermission") === "on",
          websiteUrl: field("websiteUrl"),
        }),
      });
      const result = await response.json().catch(() => ({})) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Your enquiry could not be submitted. Please use the email link below.");
      }
      form.reset();
      setSubmitted(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your enquiry could not be submitted. Please use the email link below.");
    } finally {
      setSending(false);
    }
  }

  const inputClass = "w-full rounded-xl border border-slate-600 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400";
  const labelClass = "mb-1 block text-sm font-medium text-slate-200";

  return (
    <div id="project-enquiry" className="mx-auto max-w-4xl rounded-3xl border border-slate-700 bg-slate-900 p-7 text-left sm:p-10">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">Project enquiry</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Tell us about your BPO requirement</h2>
        <p className="mt-3 leading-7 text-slate-300">Share a few details about your business and the support you need. Your enquiry will be securely recorded in the SPS Nexus Tech sales workspace so our team can review it.</p>
      </div>

      {submitted && (
        <div role="status" className="mt-6 rounded-xl border border-emerald-700/50 bg-emerald-950/40 p-4 text-sm leading-6 text-emerald-200">
          Thank you. Your enquiry has been received by SPS Nexus Tech. We will review the project details and contact you using the business email you provided.
        </div>
      )}
      {error && (
        <div role="alert" className="mt-6 rounded-xl border border-rose-700/50 bg-rose-950/40 p-4 text-sm leading-6 text-rose-200">
          {error} <a href="mailto:sales@iabhishekshukla.com" className="font-semibold underline">Email sales@iabhishekshukla.com</a>.
        </div>
      )}

      <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="sps-name" className={labelClass}>Your name *</label>
          <input id="sps-name" name="name" required autoComplete="name" maxLength={120} className={inputClass} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="sps-email" className={labelClass}>Business email *</label>
          <input id="sps-email" name="email" type="email" required autoComplete="email" maxLength={254} className={inputClass} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="sps-company" className={labelClass}>Company name *</label>
          <input id="sps-company" name="company" required autoComplete="organization" maxLength={160} className={inputClass} placeholder="Your company" />
        </div>
        <div>
          <label htmlFor="sps-website" className={labelClass}>Company website</label>
          <input id="sps-website" name="website" type="url" maxLength={300} className={inputClass} placeholder="https://yourcompany.com" />
        </div>
        <div>
          <label htmlFor="sps-country" className={labelClass}>Country / time zone</label>
          <input id="sps-country" name="country" maxLength={120} className={inputClass} placeholder="e.g. United Kingdom / GMT" />
        </div>
        <div>
          <label htmlFor="sps-role" className={labelClass}>Your role</label>
          <input id="sps-role" name="role" maxLength={120} className={inputClass} placeholder="e.g. Operations Director" />
        </div>
        <div>
          <label htmlFor="sps-service" className={labelClass}>Service required *</label>
          <select id="sps-service" name="service" required defaultValue="" className={inputClass}>
            <option value="" disabled>Select a service</option>
            <option>Inbound call handling</option>
            <option>Outbound calling</option>
            <option>Customer email / query support</option>
            <option>E-commerce and order support</option>
            <option>Back-office operations</option>
            <option>Multiple BPO services</option>
            <option>Other / not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="sps-volume" className={labelClass}>Expected calls / cases per day or month</label>
          <input id="sps-volume" name="volume" maxLength={200} className={inputClass} placeholder="Estimated volume" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sps-coverage" className={labelClass}>Required working hours and languages</label>
          <input id="sps-coverage" name="coverage" maxLength={200} className={inputClass} placeholder="e.g. Monday–Friday, 9am–6pm, English" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sps-details" className={labelClass}>Tell us about your project *</label>
          <textarea id="sps-details" name="details" required minLength={20} maxLength={3000} rows={5} className={inputClass} placeholder="Describe the work, customer type, systems, quality expectations, and any specific requirements." />
        </div>
        <div>
          <label htmlFor="sps-start" className={labelClass}>Target start date</label>
          <input id="sps-start" name="startDate" maxLength={120} className={inputClass} placeholder="e.g. January 2027" />
        </div>
        <div className="flex items-end">
          <button type="submit" disabled={sending} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 disabled:cursor-wait disabled:opacity-60">
            {sending ? "Submitting enquiry…" : "Submit project enquiry"}
          </button>
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="sps-website-url">Leave this field empty</label>
          <input id="sps-website-url" name="websiteUrl" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="flex items-start gap-3 text-sm leading-6 text-slate-300 sm:col-span-2">
          <input name="contactPermission" type="checkbox" required className="mt-1 accent-sky-400" />
          <span>I agree that SPS Nexus Tech may use these details to respond to this project enquiry. This does not enrol me in unrelated marketing emails.</span>
        </label>
        <p className="text-xs leading-5 text-slate-400 sm:col-span-2">Please do not submit passwords, payment details, sensitive customer data or other confidential information through this form.</p>
      </form>
      <p className="mt-7 text-sm text-slate-400">Prefer email? <a href="mailto:sales@iabhishekshukla.com" className="font-medium text-sky-300 hover:underline">sales@iabhishekshukla.com</a></p>
    </div>
  );
}
