"use client";

import { useMemo, useState, type FormEvent } from "react";

type Company = {
  id: string; name: string; website?: string; country?: string; industry?: string;
  status?: string; notes?: string; createdAt?: string; updatedAt?: string;
};
type Contact = {
  id: string; name: string; email?: string; role?: string; phone?: string;
  companyId: string; emailVerified?: boolean; doNotContact?: boolean;
  replyReceived?: boolean; replyReceivedAt?: string;
};
type Deal = {
  id: string; name: string; companyId: string; contactId?: string;
  stage: string; seats?: number; monthlyValue?: number; closeDate?: string;
  nextStep?: string; notes?: string;
};
type Task = {
  id: string; title: string; companyId?: string; contactId?: string;
  taskType?: string; status: string; dueAt?: string; notes?: string;
};
type Activity = {
  id: string; type: string; companyId?: string; contactId?: string;
  recipient?: string; subject?: string; content?: string; occurredAt?: string;
  status?: string;
};
type DataBundle = {
  companies: Company[]; contacts: Contact[]; deals: Deal[];
  tasks: Task[]; activities: Activity[];
};
type MailStatus = {
  zoho?: { connected: boolean; message: string };
  config?: { senderAddress?: string; zohoOAuthConfigured?: boolean };
  sending?: { sentToday: number; dailyLimit: number; cooldownSeconds: number; remainingToday: number };
};
type ApiError = { error?: string; message?: string };

const EMPTY: DataBundle = { companies: [], contacts: [], deals: [], tasks: [], activities: [] };
const STAGES = ["Qualification", "Needs Analysis", "Solution Fit", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];
const TABS = ["Overview", "Companies", "Contacts", "Pipeline", "Follow-ups", "Activity"] as const;
type Tab = (typeof TABS)[number];

function formatDate(value?: string) {
  if (!value) return "Not set";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function formatCurrency(value?: number) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "Not set";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default function SpsCrmAdmin() {
  const [token, setToken] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [data, setData] = useState<DataBundle>(EMPTY);
  const [mail, setMail] = useState<MailStatus | null>(null);
  const [tab, setTab] = useState<Tab>("Overview");
  const [search, setSearch] = useState("");
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [showDealForm, setShowDealForm] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);

  const [companyDraft, setCompanyDraft] = useState({
    name: "", website: "", country: "US", industry: "E-commerce / DTC",
    status: "New Prospect", notes: "",
  });
  const [contactDraft, setContactDraft] = useState({
    name: "", email: "", role: "", phone: "", companyId: "",
    emailVerified: false,
  });
  const [dealDraft, setDealDraft] = useState({
    name: "", companyId: "", contactId: "", stage: "Qualification",
    seats: "10", monthlyValue: "", closeDate: "", nextStep: "",
  });
  const [emailDraft, setEmailDraft] = useState({
    contactId: "", companyId: "", touch: "first_touch",
    subject: "", body: "", context: "", confirmed: false, taskId: "",
  });

  async function api<T>(path: string, method = "GET", payload?: unknown): Promise<T> {
    const response = await fetch(path, {
      method,
      headers: {
        Authorization: "Bearer " + token,
        ...(payload ? { "Content-Type": "application/json" } : {}),
      },
      body: payload ? JSON.stringify(payload) : undefined,
      cache: "no-store",
    });
    const result = await response.json().catch(() => ({})) as T & ApiError;
    if (!response.ok) throw new Error(result.error || result.message || "Request failed.");
    return result;
  }

  async function loadWorkspace() {
    const [records, mailStatus] = await Promise.all([
      api<DataBundle>("/api/crm"),
      api<MailStatus>("/api/outreach"),
    ]);
    setData(records);
    setMail(mailStatus);
    setReady(true);
  }

  async function unlock() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await loadWorkspace();
      const params = new URLSearchParams(window.location.search);
      if (params.get("zoho") === "connected") setNotice("Zoho Mail connection is ready. Confirm the sender address before the first external email.");
      if (params.get("zoho") === "denied") setError("Zoho mailbox permission was not approved.");
      if (params.get("zoho") === "error") setError("Zoho could not complete the connection. Check the OAuth settings.");
    } catch (cause) {
      setReady(false);
      setError(cause instanceof Error ? cause.message : "CRM access could not be opened.");
    } finally {
      setBusy(false);
    }
  }

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      await loadWorkspace();
      setNotice("CRM data refreshed.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Refresh failed.");
    } finally {
      setBusy(false);
    }
  }

  async function createCompany(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      await api("/api/crm", "POST", {
        type: "companies",
        record: { ...companyDraft, source: "Outbound research" },
      });
      setCompanyDraft({ name: "", website: "", country: "US", industry: "E-commerce / DTC", status: "New Prospect", notes: "" });
      setShowCompanyForm(false);
      await loadWorkspace();
      setNotice("Company saved to the CRM.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Company could not be saved.");
    } finally { setBusy(false); }
  }

  async function createContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      await api("/api/crm", "POST", {
        type: "contacts",
        record: {
          ...contactDraft,
          email: contactDraft.email.trim().toLowerCase(),
          doNotContact: false,
          replyReceived: false,
        },
      });
      setContactDraft({ name: "", email: "", role: "", phone: "", companyId: "", emailVerified: false });
      setShowContactForm(false);
      await loadWorkspace();
      setNotice("Contact saved to the CRM.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Contact could not be saved.");
    } finally { setBusy(false); }
  }

  async function createDeal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      await api("/api/crm", "POST", {
        type: "deals",
        record: {
          ...dealDraft,
          seats: Number(dealDraft.seats) || 0,
          monthlyValue: Number(dealDraft.monthlyValue) || 0,
          status: "open",
        },
      });
      setDealDraft({ name: "", companyId: "", contactId: "", stage: "Qualification", seats: "10", monthlyValue: "", closeDate: "", nextStep: "" });
      setShowDealForm(false);
      await loadWorkspace();
      setNotice("Opportunity added to the sales pipeline.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Opportunity could not be saved.");
    } finally { setBusy(false); }
  }

  async function updateStage(deal: Deal, stage: string) {
    setBusy(true); setError("");
    try {
      await api("/api/crm", "PATCH", { type: "deals", id: deal.id, changes: { stage } });
      await loadWorkspace();
      setNotice("Pipeline stage updated.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Stage could not be updated.");
    } finally { setBusy(false); }
  }

  async function updateContact(contact: Contact, changes: Record<string, unknown>) {
    setBusy(true); setError("");
    try {
      await api("/api/crm", "PATCH", { type: "contacts", id: contact.id, changes });
      await loadWorkspace();
      setNotice("Contact preferences updated.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Contact could not be updated.");
    } finally { setBusy(false); }
  }

  async function markReply(contact: Contact) {
    setBusy(true); setError("");
    try {
      await api("/api/crm", "PATCH", {
        type: "contacts", id: contact.id,
        changes: { replyReceived: true, replyReceivedAt: new Date().toISOString() },
      });
      const openTasks = data.tasks.filter((task) => task.contactId === contact.id && task.status === "open");
      for (const task of openTasks) {
        await api("/api/crm", "PATCH", { type: "tasks", id: task.id, changes: { status: "paused", notes: "Paused because a reply was recorded. Review the conversation before creating another follow-up." } });
      }
      await loadWorkspace();
      setNotice("Reply recorded. Open follow-up tasks for this contact have been paused.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Reply status could not be updated.");
    } finally { setBusy(false); }
  }

  async function completeTask(task: Task) {
    setBusy(true); setError("");
    try {
      await api("/api/crm", "PATCH", { type: "tasks", id: task.id, changes: { status: "completed", completedAt: new Date().toISOString() } });
      await loadWorkspace();
      setNotice("Follow-up task completed.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Task could not be updated.");
    } finally { setBusy(false); }
  }

  function openComposer(contact?: Contact, task?: Task) {
    const companyId = task?.companyId || contact?.companyId || "";
    const contactId = task?.contactId || contact?.id || "";
    setEmailDraft({
      contactId,
      companyId,
      touch: task ? "follow_up" : "first_touch",
      subject: "",
      body: "",
      context: "",
      confirmed: false,
      taskId: task?.id || "",
    });
    setComposerOpen(true);
    setError("");
    setNotice("");
  }

  function selectEmailContact(contactId: string) {
    const contact = data.contacts.find((item) => item.id === contactId);
    setEmailDraft((previous) => ({
      ...previous,
      contactId,
      companyId: contact?.companyId || "",
      subject: "",
      body: "",
      confirmed: false,
    }));
  }

  async function generateEmail() {
    const contact = data.contacts.find((item) => item.id === emailDraft.contactId);
    const company = data.companies.find((item) => item.id === emailDraft.companyId);
    if (!contact || !company) {
      setError("Select a saved company and contact before generating an email.");
      return;
    }
    setBusy(true); setError("");
    try {
      const result = await api<{ subject: string; body: string }>("/api/crm/ai-draft", "POST", {
        company: company.name,
        contactName: contact.name,
        role: contact.role || "",
        website: company.website || "",
        context: emailDraft.context,
        touch: emailDraft.touch,
      });
      setEmailDraft((previous) => ({ ...previous, subject: result.subject, body: result.body, confirmed: false }));
      setNotice("OpenAI draft generated. Verify every company reference and recipient before sending.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Email draft could not be generated.");
    } finally { setBusy(false); }
  }

  async function sendEmail() {
    const contact = data.contacts.find((item) => item.id === emailDraft.contactId);
    if (!contact?.email) { setError("The selected contact does not have an email address."); return; }
    if (!contact.emailVerified) { setError("Mark the business email as verified on the contact record first."); return; }
    if (!emailDraft.confirmed) { setError("Confirm the contact and email content before sending."); return; }
    setBusy(true); setError("");
    try {
      const result = await api<{ message: string }>("/api/crm/send", "POST", {
        contactId: emailDraft.contactId,
        companyId: emailDraft.companyId,
        taskId: emailDraft.touch === "follow_up" ? emailDraft.taskId : "",
        to: contact.email,
        subject: emailDraft.subject,
        content: emailDraft.body,
        touch: emailDraft.touch,
        confirmedBusinessContact: true,
        followUpDays: 4,
      });
      setComposerOpen(false);
      setEmailDraft({ contactId: "", companyId: "", touch: "first_touch", subject: "", body: "", context: "", confirmed: false, taskId: "" });
      await loadWorkspace();
      setNotice(result.message || "Email sent through Zoho Mail.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Email could not be sent.");
    } finally { setBusy(false); }
  }

  async function connectZoho() {
    setBusy(true); setError("");
    try {
      const result = await api<{ authorizationUrl?: string }>("/api/outreach/zoho/connect", "POST", {});
      if (!result.authorizationUrl) throw new Error("Zoho did not return an authorisation URL.");
      window.location.assign(result.authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Zoho connection could not start.");
      setBusy(false);
    }
  }

  const companyName = (id?: string) => data.companies.find((company) => company.id === id)?.name || "Unlinked company";
  const contactName = (id?: string) => data.contacts.find((contact) => contact.id === id)?.name || "Unlinked contact";
  const dueTasks = useMemo(
    () => data.tasks.filter((task) => task.status === "open").sort((a, b) => String(a.dueAt || "").localeCompare(String(b.dueAt || ""))),
    [data.tasks],
  );
  const filteredCompanies = data.companies.filter((company) =>
    (company.name + " " + (company.website || "") + " " + (company.industry || "")).toLowerCase().includes(search.toLowerCase()),
  );
  const filteredContacts = data.contacts.filter((contact) =>
    (contact.name + " " + (contact.email || "") + " " + (contact.role || "")).toLowerCase().includes(search.toLowerCase()),
  );
  const filteredDeals = data.deals.filter((deal) =>
    (deal.name + " " + companyName(deal.companyId)).toLowerCase().includes(search.toLowerCase()),
  );

  if (!ready) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100">
        <div className="mx-auto max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">SPS NEXUS TECH · PRIVATE CRM</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight">Sales workspace</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Manage direct-client prospects, decision-makers, opportunities, email activity and follow-up reminders in one private workspace.
          </p>
          <form onSubmit={(event) => { event.preventDefault(); void unlock(); }} className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <label htmlFor="crm-admin-token" className="block text-sm font-medium">Administrator access token</label>
            <input id="crm-admin-token" type="password" autoComplete="off" value={token} onChange={(event) => setToken(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Enter the private CRM access token" />
            <button type="submit" disabled={busy || !token.trim()} className="mt-4 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50">{busy ? "Opening workspace…" : "Unlock CRM"}</button>
            <p className="mt-4 text-xs leading-5 text-slate-400">The token remains in this page's memory only. It is not saved to browser storage.</p>
          </form>
          {error && <p role="alert" className="mt-4 rounded-xl border border-rose-800 bg-rose-950/40 p-4 text-sm text-rose-200">{error}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">SPS NEXUS TECH PRIVATE LIMITED</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Sales CRM</h1>
            <p className="mt-1 text-sm text-slate-400">Direct-client acquisition · United States & United Kingdom</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => void refresh()} disabled={busy} className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 disabled:opacity-50">Refresh</button>
            <a href="https://www.iabhishekshukla.com/customer-support-outsourcing" target="_blank" rel="noreferrer" className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200">Open website</a>
            <button onClick={() => { setReady(false); setToken(""); setData(EMPTY); }} className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200">Lock</button>
          </div>
        </header>

        <section className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><p className="text-xs text-slate-400">Companies / prospects</p><p className="mt-2 text-3xl font-semibold tabular-nums">{data.companies.length}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><p className="text-xs text-slate-400">Contacts</p><p className="mt-2 text-3xl font-semibold tabular-nums">{data.contacts.length}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><p className="text-xs text-slate-400">Open opportunities</p><p className="mt-2 text-3xl font-semibold tabular-nums">{data.deals.filter((deal) => !["Closed Won", "Closed Lost"].includes(deal.stage)).length}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><p className="text-xs text-slate-400">Follow-ups due / open</p><p className="mt-2 text-3xl font-semibold tabular-nums">{dueTasks.length}</p></div>
        </section>

        <section className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <div>
            <p className="text-sm font-semibold">Sales mailbox: {mail?.config?.senderAddress || "sales@iabhishekshukla.com"}</p>
            <p className="mt-1 text-xs text-slate-400">{mail?.zoho?.message || "Check Zoho Mail connection."} {mail?.sending ? " · " + mail.sending.sentToday + " / " + mail.sending.dailyLimit + " emails sent today" : ""}</p>
          </div>
          {mail?.zoho?.connected
            ? <span className="rounded-full border border-emerald-800 bg-emerald-950/40 px-3 py-2 text-xs font-medium text-emerald-200">Zoho connected</span>
            : <button onClick={() => void connectZoho()} disabled={busy || !mail?.config?.zohoOAuthConfigured} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50">Connect Zoho Mail</button>}
        </section>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap gap-2">
            {TABS.map((item) => (
              <button key={item} onClick={() => setTab(item)} className={"rounded-full px-4 py-2 text-sm " + (tab === item ? "bg-cyan-300 font-semibold text-slate-950" : "border border-slate-700 text-slate-300 hover:border-slate-500")}>{item}</button>
            ))}
          </nav>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search CRM…" className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm outline-none focus:border-cyan-400 sm:w-64" />
        </div>

        {tab === "Overview" && (
          <section className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">Sales pipeline</h2><button onClick={() => { setTab("Pipeline"); setShowDealForm(true); }} className="text-sm font-medium text-cyan-300">Add opportunity</button></div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STAGES.slice(0, 4).map((stage) => <div key={stage} className="rounded-xl bg-slate-950 p-3"><p className="text-xs text-slate-400">{stage}</p><p className="mt-2 text-2xl font-semibold">{data.deals.filter((deal) => deal.stage === stage).length}</p></div>)}
              </div>
              <div className="mt-4 space-y-3">
                {data.deals.slice(0, 5).map((deal) => <div key={deal.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3"><div><p className="text-sm font-medium">{deal.name}</p><p className="mt-1 text-xs text-slate-400">{companyName(deal.companyId)} · {deal.stage}</p></div><p className="text-sm tabular-nums text-slate-300">{formatCurrency(deal.monthlyValue)}</p></div>)}
                {!data.deals.length && <p className="py-6 text-sm text-slate-400">No opportunities yet. Add a qualified prospect to begin tracking a deal.</p>}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">Next follow-ups</h2><button onClick={() => setTab("Follow-ups")} className="text-sm font-medium text-cyan-300">View all</button></div>
              <div className="mt-4 space-y-3">
                {dueTasks.slice(0, 6).map((task) => <div key={task.id} className="rounded-xl bg-slate-950 p-3"><p className="text-sm font-medium">{task.title}</p><p className="mt-1 text-xs text-slate-400">{companyName(task.companyId)} · Due {formatDate(task.dueAt)}</p></div>)}
                {!dueTasks.length && <p className="py-6 text-sm text-slate-400">No open follow-up tasks. A reminder is created automatically after each CRM email send.</p>}
              </div>
            </div>
          </section>
        )}

        {tab === "Companies" && (
          <section className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold">Companies & leads</h2><p className="mt-1 text-xs text-slate-400">Company-level prospect records. Add a verified decision-maker as a contact.</p></div><button onClick={() => setShowCompanyForm(!showCompanyForm)} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">+ Add company</button></div>
            {showCompanyForm && <form onSubmit={createCompany} className="mt-5 grid gap-3 rounded-xl border border-slate-700 bg-slate-950 p-4 sm:grid-cols-2">
              <input required value={companyDraft.name} onChange={(e) => setCompanyDraft({ ...companyDraft, name: e.target.value })} placeholder="Company name" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <input value={companyDraft.website} onChange={(e) => setCompanyDraft({ ...companyDraft, website: e.target.value })} placeholder="Website URL" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <select value={companyDraft.country} onChange={(e) => setCompanyDraft({ ...companyDraft, country: e.target.value })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"><option value="US">United States</option><option value="UK">United Kingdom</option></select>
              <select value={companyDraft.industry} onChange={(e) => setCompanyDraft({ ...companyDraft, industry: e.target.value })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"><option>E-commerce / DTC</option><option>Travel / Hospitality</option><option>Logistics / Courier</option><option>Home / Field Services</option><option>Education / Training</option><option>Other</option></select>
              <select value={companyDraft.status} onChange={(e) => setCompanyDraft({ ...companyDraft, status: e.target.value })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"><option>New Prospect</option><option>Researching</option><option>Qualified</option><option>Disqualified</option><option>Customer</option></select>
              <input value={companyDraft.notes} onChange={(e) => setCompanyDraft({ ...companyDraft, notes: e.target.value })} placeholder="Verified notes / qualification context" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <div className="flex gap-2 sm:col-span-2"><button disabled={busy} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">Save company</button><button type="button" onClick={() => setShowCompanyForm(false)} className="rounded-full border border-slate-700 px-4 py-2 text-sm">Cancel</button></div>
            </form>}
            <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="text-xs text-slate-400"><tr><th className="pb-3 pr-4">Company</th><th className="pb-3 pr-4">Market</th><th className="pb-3 pr-4">Industry</th><th className="pb-3 pr-4">Status</th><th className="pb-3">Contacts</th></tr></thead><tbody>{filteredCompanies.map((company) => <tr key={company.id} className="border-t border-slate-800"><td className="py-3 pr-4"><p className="font-medium">{company.name}</p>{company.website && <a href={company.website.startsWith("http") ? company.website : "https://" + company.website} target="_blank" rel="noreferrer" className="mt-1 block text-xs text-cyan-300">{company.website}</a>}</td><td className="py-3 pr-4">{company.country || "—"}</td><td className="py-3 pr-4">{company.industry || "—"}</td><td className="py-3 pr-4">{company.status || "New Prospect"}</td><td className="py-3">{data.contacts.filter((contact) => contact.companyId === company.id).length}</td></tr>)}</tbody></table>{!filteredCompanies.length && <p className="py-8 text-center text-sm text-slate-400">No matching companies yet.</p>}</div>
          </section>
        )}

        {tab === "Contacts" && (
          <section className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold">Decision-makers & contacts</h2><p className="mt-1 text-xs text-slate-400">Only verified public business email addresses can be used for sending.</p></div><button onClick={() => setShowContactForm(!showContactForm)} disabled={!data.companies.length} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-40">+ Add contact</button></div>
            {showContactForm && <form onSubmit={createContact} className="mt-5 grid gap-3 rounded-xl border border-slate-700 bg-slate-950 p-4 sm:grid-cols-2">
              <input required value={contactDraft.name} onChange={(e) => setContactDraft({ ...contactDraft, name: e.target.value })} placeholder="Contact full name" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <input type="email" value={contactDraft.email} onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })} placeholder="Business email address" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <input value={contactDraft.role} onChange={(e) => setContactDraft({ ...contactDraft, role: e.target.value })} placeholder="Role / decision-maker title" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <input value={contactDraft.phone} onChange={(e) => setContactDraft({ ...contactDraft, phone: e.target.value })} placeholder="Phone (optional)" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <select required value={contactDraft.companyId} onChange={(e) => setContactDraft({ ...contactDraft, companyId: e.target.value })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"><option value="">Link company</option>{data.companies.map((company) => <option key={company.id} value={company.id}>{company.name}</option>)}</select>
              <label className="flex items-center gap-2 text-sm text-slate-300"><input type="checkbox" checked={contactDraft.emailVerified} onChange={(e) => setContactDraft({ ...contactDraft, emailVerified: e.target.checked })} className="h-4 w-4 accent-cyan-300" /> I verified this address on a public company source</label>
              <div className="flex gap-2 sm:col-span-2"><button disabled={busy} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">Save contact</button><button type="button" onClick={() => setShowContactForm(false)} className="rounded-full border border-slate-700 px-4 py-2 text-sm">Cancel</button></div>
            </form>}
            <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="text-xs text-slate-400"><tr><th className="pb-3 pr-4">Contact</th><th className="pb-3 pr-4">Company</th><th className="pb-3 pr-4">Email status</th><th className="pb-3 pr-4">Reply status</th><th className="pb-3">Actions</th></tr></thead><tbody>{filteredContacts.map((contact) => <tr key={contact.id} className="border-t border-slate-800"><td className="py-3 pr-4"><p className="font-medium">{contact.name}</p><p className="mt-1 text-xs text-slate-400">{contact.role || "Role not entered"}</p></td><td className="py-3 pr-4">{companyName(contact.companyId)}</td><td className="py-3 pr-4">{contact.email || "No email"} · {contact.emailVerified ? "Verified" : "Unverified"}</td><td className="py-3 pr-4">{contact.replyReceived ? "Reply recorded" : "No reply recorded"}</td><td className="py-3"><div className="flex flex-wrap gap-2"><button onClick={() => openComposer(contact)} disabled={!contact.email || !contact.emailVerified || contact.doNotContact} className="rounded-full border border-cyan-700 px-3 py-1.5 text-xs text-cyan-200 disabled:opacity-40">Compose</button><button onClick={() => void updateContact(contact, { emailVerified: !contact.emailVerified })} className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300">{contact.emailVerified ? "Unverify" : "Verify email"}</button><button onClick={() => void updateContact(contact, { doNotContact: !contact.doNotContact })} className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300">{contact.doNotContact ? "Remove suppression" : "Suppress"}</button>{!contact.replyReceived && <button onClick={() => void markReply(contact)} className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300">Record reply</button>}</div></td></tr>)}</tbody></table>{!filteredContacts.length && <p className="py-8 text-center text-sm text-slate-400">No contacts found. Add a contact to begin individual outreach.</p>}</div>
          </section>
        )}

        {tab === "Pipeline" && (
          <section className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold">Opportunity pipeline</h2><p className="mt-1 text-xs text-slate-400">Move each opportunity as the buyer progresses.</p></div><button onClick={() => setShowDealForm(!showDealForm)} disabled={!data.companies.length} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-40">+ Add opportunity</button></div>
            {showDealForm && <form onSubmit={createDeal} className="mt-5 grid gap-3 rounded-xl border border-slate-700 bg-slate-950 p-4 sm:grid-cols-2">
              <input required value={dealDraft.name} onChange={(e) => setDealDraft({ ...dealDraft, name: e.target.value })} placeholder="Opportunity name" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <select required value={dealDraft.companyId} onChange={(e) => setDealDraft({ ...dealDraft, companyId: e.target.value, contactId: "" })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"><option value="">Select company</option>{data.companies.map((company) => <option key={company.id} value={company.id}>{company.name}</option>)}</select>
              <select value={dealDraft.contactId} onChange={(e) => setDealDraft({ ...dealDraft, contactId: e.target.value })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"><option value="">Primary contact (optional)</option>{data.contacts.filter((contact) => contact.companyId === dealDraft.companyId).map((contact) => <option key={contact.id} value={contact.id}>{contact.name}</option>)}</select>
              <select value={dealDraft.stage} onChange={(e) => setDealDraft({ ...dealDraft, stage: e.target.value })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm">{STAGES.map((stage) => <option key={stage}>{stage}</option>)}</select>
              <input type="number" min="1" max="500" value={dealDraft.seats} onChange={(e) => setDealDraft({ ...dealDraft, seats: e.target.value })} placeholder="Pilot seats" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <input type="number" min="0" value={dealDraft.monthlyValue} onChange={(e) => setDealDraft({ ...dealDraft, monthlyValue: e.target.value })} placeholder="Estimated monthly value (USD)" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <input type="date" value={dealDraft.closeDate} onChange={(e) => setDealDraft({ ...dealDraft, closeDate: e.target.value })} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <input value={dealDraft.nextStep} onChange={(e) => setDealDraft({ ...dealDraft, nextStep: e.target.value })} placeholder="Next commercial step" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" />
              <div className="flex gap-2 sm:col-span-2"><button disabled={busy} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">Save opportunity</button><button type="button" onClick={() => setShowDealForm(false)} className="rounded-full border border-slate-700 px-4 py-2 text-sm">Cancel</button></div>
            </form>}
            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">{STAGES.map((stage) => <div key={stage} className="min-h-36 rounded-xl border border-slate-800 bg-slate-950 p-3"><div className="flex items-center justify-between"><h3 className="text-sm font-semibold">{stage}</h3><span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300">{filteredDeals.filter((deal) => deal.stage === stage).length}</span></div><div className="mt-3 space-y-3">{filteredDeals.filter((deal) => deal.stage === stage).map((deal) => <div key={deal.id} className="rounded-lg border border-slate-800 bg-slate-900 p-3"><p className="text-sm font-medium">{deal.name}</p><p className="mt-1 text-xs text-slate-400">{companyName(deal.companyId)}</p><div className="mt-2 flex items-center justify-between text-xs text-slate-300"><span>{deal.seats || "—"} seats</span><span>{formatCurrency(deal.monthlyValue)}</span></div><select value={deal.stage} onChange={(e) => void updateStage(deal, e.target.value)} className="mt-3 w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs">{STAGES.map((option) => <option key={option}>{option}</option>)}</select></div>)}</div></div>)}</div>
          </section>
        )}

        {tab === "Follow-ups" && (
          <section className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-lg font-semibold">Follow-up queue</h2><p className="mt-1 text-xs text-slate-400">The CRM creates the next reminder after an email is sent. Review replies before sending a follow-up.</p>
            <div className="mt-5 space-y-3">{data.tasks.filter((task) => task.status !== "completed").sort((a, b) => String(a.dueAt || "").localeCompare(String(b.dueAt || ""))).map((task) => {
              const contact = data.contacts.find((item) => item.id === task.contactId);
              return <div key={task.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4"><div><p className="font-medium">{task.title}</p><p className="mt-1 text-xs text-slate-400">{companyName(task.companyId)} · {contact?.email || "No email"} · Due {formatDate(task.dueAt)} · {task.status}</p>{task.notes && <p className="mt-2 text-xs text-slate-500">{task.notes}</p>}</div><div className="flex flex-wrap gap-2">{task.status === "open" && contact && <button onClick={() => openComposer(contact, task)} disabled={!contact.emailVerified || contact.doNotContact || contact.replyReceived} className="rounded-full border border-cyan-700 px-3 py-2 text-xs text-cyan-200 disabled:opacity-40">Draft follow-up</button>}{task.status === "open" && <button onClick={() => void completeTask(task)} className="rounded-full border border-slate-700 px-3 py-2 text-xs text-slate-300">Complete</button>}</div></div>;
            })}{!data.tasks.some((task) => task.status !== "completed") && <p className="py-8 text-center text-sm text-slate-400">No follow-ups are scheduled. A task is added automatically after each send.</p>}</div>
          </section>
        )}

        {tab === "Activity" && (
          <section className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5"><h2 className="text-lg font-semibold">Email & activity history</h2><div className="mt-5 space-y-3">{data.activities.slice().sort((a, b) => String(b.occurredAt || "").localeCompare(String(a.occurredAt || ""))).map((activity) => <div key={activity.id} className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold">{activity.subject || activity.type.replaceAll("_", " ")}</p><span className="text-xs text-slate-400">{formatDate(activity.occurredAt)}</span></div><p className="mt-1 text-xs text-slate-400">{companyName(activity.companyId)} · {contactName(activity.contactId)} · {activity.recipient || ""}</p>{activity.content && <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-300">{activity.content}</p>}</div>)}{!data.activities.length && <p className="py-8 text-center text-sm text-slate-400">No activity has been recorded yet.</p>}</div></section>
        )}

        {composerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-3 sm:p-6">
            <section className="my-auto w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl sm:p-6">
              <div className="flex items-start justify-between gap-3"><div><h2 className="text-xl font-semibold">Compose business email</h2><p className="mt-1 text-xs text-slate-400">AI drafts with OpenAI. Zoho Mail delivers the email from your connected mailbox.</p></div><button onClick={() => setComposerOpen(false)} className="rounded-full border border-slate-700 px-3 py-1.5 text-sm">Close</button></div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <select value={emailDraft.contactId} onChange={(e) => selectEmailContact(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"><option value="">Select contact</option>{data.contacts.map((contact) => <option key={contact.id} value={contact.id}>{contact.name} · {companyName(contact.companyId)}</option>)}</select>
                <select value={emailDraft.touch} onChange={(e) => setEmailDraft({ ...emailDraft, touch: e.target.value, confirmed: false })} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"><option value="first_touch">First introduction</option><option value="follow_up">Follow-up</option></select>
              </div>
              <p className="mt-2 text-xs text-slate-400">To: {data.contacts.find((contact) => contact.id === emailDraft.contactId)?.email || "Choose a contact with a verified email"}</p>
              <textarea rows={3} value={emailDraft.context} onChange={(e) => setEmailDraft({ ...emailDraft, context: e.target.value })} placeholder="Paste verified public company context to personalise this email. Do not add guesses or private customer information." className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm leading-5" />
              <button onClick={() => void generateEmail()} disabled={busy || !emailDraft.contactId} className="mt-3 rounded-full border border-cyan-700 px-4 py-2 text-sm font-semibold text-cyan-200 disabled:opacity-40">Generate draft with OpenAI</button>
              <label className="mt-4 block text-sm font-medium">Subject</label><input value={emailDraft.subject} onChange={(e) => setEmailDraft({ ...emailDraft, subject: e.target.value, confirmed: false })} maxLength={180} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm" />
              <label className="mt-4 block text-sm font-medium">Email body</label><textarea rows={12} value={emailDraft.body} onChange={(e) => setEmailDraft({ ...emailDraft, body: e.target.value, confirmed: false })} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm leading-6" />
              <label className="mt-4 flex items-start gap-3 text-xs leading-5 text-slate-300"><input type="checkbox" checked={emailDraft.confirmed} onChange={(e) => setEmailDraft({ ...emailDraft, confirmed: e.target.checked })} className="mt-1 h-4 w-4 accent-cyan-300" /> I checked the recipient, verified the public business contact, confirmed the company information and reviewed the opt-out line. Send one individual email only.</label>
              <div className="mt-5 flex flex-wrap justify-end gap-2"><button onClick={() => setComposerOpen(false)} className="rounded-full border border-slate-700 px-4 py-2 text-sm">Cancel</button><button onClick={() => void sendEmail()} disabled={busy || !mail?.zoho?.connected || !emailDraft.subject.trim() || emailDraft.body.trim().length < 30 || !emailDraft.confirmed} className="rounded-full bg-cyan-300 px-5 py-2 text-sm font-semibold text-slate-950 disabled:opacity-40">{busy ? "Sending…" : "Send through Zoho"}</button></div>
              <p className="mt-3 text-xs text-slate-500">A four-day follow-up reminder is created after a successful send. The CRM does not silently auto-send later emails; review the conversation and approve each follow-up.</p>
            </section>
          </div>
        )}

        {notice && <p role="status" className="mt-5 rounded-xl border border-emerald-800 bg-emerald-950/40 p-3 text-sm text-emerald-200">{notice}</p>}
        {error && <p role="alert" className="mt-5 rounded-xl border border-rose-800 bg-rose-950/40 p-3 text-sm text-rose-200">{error}</p>}
        <footer className="mt-8 border-t border-slate-800 pt-4 text-xs leading-5 text-slate-500">Private administrator workspace · one recipient per message · 20 external emails per India calendar day · minimum five-minute interval · maintain your own suppression list and honour opt-out requests.</footer>
      </div>
    </main>
  );
}
