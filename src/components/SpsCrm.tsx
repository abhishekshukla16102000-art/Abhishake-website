"use client";

import { useMemo, useState, type FormEvent } from "react";

type Row = Record<string, unknown> & { id: string };
type Workspace = {
  accounts: Row[];
  leads: Row[];
  contacts: Row[];
  deals: Row[];
  activities: Row[];
  followups: Row[];
  suppressions: Row[];
  automationPaused: boolean;
};
type OutreachStatus = {
  config?: { openAIConfigured?: boolean; zohoOAuthConfigured?: boolean; senderAddress?: string; model?: string };
  zoho?: { connected?: boolean; message?: string };
  sending?: { sentToday?: number; dailyLimit?: number; cooldownSeconds?: number; remainingToday?: number };
};

const emptyWorkspace: Workspace = {
  accounts: [], leads: [], contacts: [], deals: [], activities: [], followups: [], suppressions: [], automationPaused: true,
};
const stages = ["Qualification", "Needs Analysis", "Solution Fit", "Proposal Sent", "Negotiation", "Closed Won", "Closed Lost"];
const industries = ["E-commerce / DTC", "Travel / Hospitality", "Logistics / Courier", "Home / Field Services", "Education / Training", "Other"];
const tabs = ["Dashboard", "Lead Discovery", "Companies", "Contacts", "Opportunities", "Conversations", "Outreach Campaigns", "Follow-ups", "AI Sales Assistant", "Reports", "Data Sources & Settings"] as const;
type Tab = (typeof tabs)[number];
const tabViews: Record<Tab, string> = {
  Dashboard: "Overview", "Lead Discovery": "Discovery", Companies: "Accounts", Contacts: "Contacts",
  Opportunities: "Pipeline", Conversations: "Conversations", "Outreach Campaigns": "Campaigns",
  "Follow-ups": "Follow-ups", "AI Sales Assistant": "Assistant", Reports: "Reports",
  "Data Sources & Settings": "Settings",
};

function dateLabel(value: unknown) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n > 0
    ? new Date(n).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    : "—";
}
function money(value: unknown, currency: unknown) {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: typeof currency === "string" ? currency : "USD",
    maximumFractionDigits: 0,
  }).format(n);
}
function statusClass(value: unknown) {
  const status = String(value ?? "").toLowerCase();
  if (["sent", "closed won", "replied", "completed"].includes(status)) return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  if (["queued", "active", "contacted", "proposal sent", "negotiation"].includes(status)) return "border-cyan-500/30 bg-cyan-500/10 text-cyan-200";
  if (["cancelled", "closed lost", "do-not-contact", "stopped", "failed"].includes(status)) return "border-rose-500/30 bg-rose-500/10 text-rose-300";
  return "border-slate-600 bg-slate-800 text-slate-300";
}

export default function SpsCrm() {
  const [adminToken, setAdminToken] = useState("");
  const [authorised, setAuthorised] = useState(false);
  const [workspace, setWorkspace] = useState<Workspace>(emptyWorkspace);
  const [outreach, setOutreach] = useState<OutreachStatus | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("Dashboard");
  const [usTarget, setUsTarget] = useState(50);
  const [renderTime] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showDealForm, setShowDealForm] = useState(false);
  const [editingLead, setEditingLead] = useState<Row | null>(null);
  const [editLeadForm, setEditLeadForm] = useState({ contactName: "", title: "", email: "", phone: "" });
  const [selectedLead, setSelectedLead] = useState<Row | null>(null);
  const [emailSubject, setEmailSubject] = useState("Customer Support Partnership | SPS Nexus Tech");
  const [emailBody, setEmailBody] = useState("");
  const [emailContext, setEmailContext] = useState("");
  const [confirmedContact, setConfirmedContact] = useState(false);
  const [approveSequence, setApproveSequence] = useState(false);
  const [leadForm, setLeadForm] = useState({
    companyName: "", website: "", country: "United States", industry: industries[0],
    contactName: "", title: "", email: "", phone: "", source: "Manual research", notes: "",
  });
  const [dealForm, setDealForm] = useState({
    leadId: "", value: "", currency: "USD", stage: "Qualification", expectedCloseDate: "",
  });

  async function api(path: string, method = "GET", body?: Record<string, unknown>) {
    const response = await fetch(path, {
      method,
      headers: {
        Authorization: `Bearer ${adminToken}`,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
    const data = await response.json().catch(() => ({})) as Record<string, unknown>;
    if (!response.ok) throw new Error(String(data.error ?? "The request failed."));
    return data;
  }

  async function loadWorkspace() {
    const data = await api("/api/crm") as unknown as Workspace;
    setWorkspace({
      accounts: data.accounts ?? [],
      leads: data.leads ?? [],
      contacts: data.contacts ?? [],
      deals: data.deals ?? [],
      activities: data.activities ?? [],
      followups: data.followups ?? [],
      suppressions: data.suppressions ?? [],
      automationPaused: data.automationPaused !== false,
    });
    try {
      const status = await api("/api/outreach") as unknown as OutreachStatus;
      setOutreach(status);
    } catch {
      setOutreach(null);
    }
  }

  async function unlock() {
    setBusy(true); setError(""); setNotice("");
    try {
      const data = await api("/api/crm") as unknown as Workspace;
      setWorkspace({
        accounts: data.accounts ?? [], leads: data.leads ?? [], contacts: data.contacts ?? [],
        deals: data.deals ?? [], activities: data.activities ?? [], followups: data.followups ?? [],
        suppressions: data.suppressions ?? [],
        automationPaused: data.automationPaused !== false,
      });
      try {
        setOutreach(await api("/api/outreach") as unknown as OutreachStatus);
      } catch {
        setOutreach(null);
      }
      setAuthorised(true);
      setNotice("Private CRM workspace unlocked.");
    } catch (cause) {
      setAuthorised(false);
      setError(cause instanceof Error ? cause.message : "Could not unlock the CRM.");
    } finally {
      setBusy(false);
    }
  }

  async function toggleAutomation() {
    const nextPaused = !workspace.automationPaused;
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await api("/api/crm", "POST", { action: "pause-automation", paused: nextPaused });
      setWorkspace((current) => ({ ...current, automationPaused: nextPaused }));
      setNotice(String(result.message ?? (nextPaused ? "Automatic follow-ups paused." : "Automatic follow-ups enabled.")));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not change automatic follow-up setting.");
    } finally { setBusy(false); }
  }

  async function refresh() {
    setBusy(true); setError("");
    try {
      await loadWorkspace();
      setNotice("CRM data refreshed.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Refresh failed.");
    } finally { setBusy(false); }
  }

  async function createLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      const existingAccount = workspace.accounts.find((item) =>
        String(item.name ?? "").trim().toLowerCase() === leadForm.companyName.trim().toLowerCase()
      );
      const accountResult = existingAccount
        ? { record: existingAccount }
        : await api("/api/crm", "POST", {
            action: "create",
            collection: "accounts",
            data: {
              name: leadForm.companyName.trim(),
              website: leadForm.website.trim(),
              country: leadForm.country,
              industry: leadForm.industry,
              source: leadForm.source,
              notes: leadForm.notes.trim(),
            },
          });
      const account = accountResult.record as Row;
      if (leadForm.contactName.trim()) {
        await api("/api/crm", "POST", {
          action: "create",
          collection: "contacts",
          data: {
            accountId: account.id,
            accountName: leadForm.companyName.trim(),
            name: leadForm.contactName.trim(),
            title: leadForm.title.trim(),
            email: leadForm.email.trim().toLowerCase(),
            phone: leadForm.phone.trim(),
          },
        });
      }
      await api("/api/crm", "POST", {
        action: "create",
        collection: "leads",
        data: {
          accountId: account.id,
          companyName: leadForm.companyName.trim(),
          website: leadForm.website.trim(),
          country: leadForm.country,
          industry: leadForm.industry,
          contactName: leadForm.contactName.trim(),
          title: leadForm.title.trim(),
          email: leadForm.email.trim().toLowerCase(),
          phone: leadForm.phone.trim(),
          source: leadForm.source,
          notes: leadForm.notes.trim(),
          status: "new",
          sequenceApproved: false,
          sequenceStatus: "not-approved",
          doNotContact: false,
        },
      });
      setShowLeadForm(false);
      setLeadForm({
        companyName: "", website: "", country: "United States", industry: industries[0],
        contactName: "", title: "", email: "", phone: "", source: "Manual research", notes: "",
      });
      await loadWorkspace();
      setNotice("Account, contact and lead saved.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save the lead.");
    } finally { setBusy(false); }
  }

  async function createDeal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lead = workspace.leads.find((item) => item.id === dealForm.leadId);
    if (!lead) { setError("Select a lead before creating a deal."); return; }
    setBusy(true); setError(""); setNotice("");
    try {
      await api("/api/crm", "POST", {
        action: "create",
        collection: "deals",
        data: {
          leadId: lead.id,
          accountId: String(lead.accountId ?? ""),
          companyName: String(lead.companyName ?? ""),
          value: Number(dealForm.value || 0),
          currency: dealForm.currency,
          stage: dealForm.stage,
          expectedCloseDate: dealForm.expectedCloseDate,
          status: "open",
        },
      });
      setShowDealForm(false);
      setDealForm({ leadId: "", value: "", currency: "USD", stage: "Qualification", expectedCloseDate: "" });
      await loadWorkspace();
      setNotice("Deal added to the sales pipeline.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not create the deal.");
    } finally { setBusy(false); }
  }

  async function startZohoConnect() {
    setBusy(true); setError("");
    try {
      const data = await api("/api/outreach/zoho/connect", "POST", {});
      const url = String(data.authorizationUrl ?? "");
      if (!url) throw new Error("Zoho did not return an authorisation URL.");
      window.location.assign(url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not start Zoho Mail connection.");
      setBusy(false);
    }
  }

  async function sendMailboxTest() {
    setBusy(true); setError(""); setNotice("");
    try {
      const sender = String(outreach?.config?.senderAddress ?? "sales@iabhishekshukla.com");
      const result = await api("/api/outreach", "POST", { action: "test", to: sender });
      setNotice(String(result.message ?? "Test email accepted by Zoho."));
      await loadWorkspace();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The mailbox test failed.");
    } finally { setBusy(false); }
  }

  async function generateDraft() {
    if (!selectedLead) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const data = await api("/api/outreach", "POST", {
        action: "draft",
        company: String(selectedLead.companyName ?? ""),
        context: emailContext || String(selectedLead.notes ?? ""),
      });
      setEmailSubject(String(data.subject ?? "Customer Support Partnership | SPS Nexus Tech"));
      setEmailBody(String(data.body ?? ""));
      setNotice("OpenAI prepared the draft. Verify all details before sending.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not generate the email draft.");
    } finally { setBusy(false); }
  }

  async function sendEmail() {
    if (!selectedLead) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const recipient = String(selectedLead.email ?? "").trim().toLowerCase();
      if (!confirmedContact) throw new Error("Confirm that the address is a verified public business contact.");
      const sent = await api("/api/outreach", "POST", {
        action: "send",
        to: recipient,
        subject: emailSubject,
        content: emailBody,
        confirmedBusinessContact: true,
      });
      try {
        await api("/api/crm", "POST", {
          action: "record-email",
          leadId: selectedLead.id,
          recipient,
          subject: emailSubject,
          body: emailBody,
          sequenceApproved: approveSequence,
        });
      } catch {
        setNotice("Email was accepted by Zoho, but the CRM activity could not be saved. Do not resend it; refresh and check Sent.");
        setSelectedLead(null);
        return;
      }
      setNotice(String(sent.message ?? "Email accepted by Zoho. CRM activity and follow-up sequence saved."));
      setSelectedLead(null);
      setEmailBody("");
      setConfirmedContact(false);
      setApproveSequence(false);
      await loadWorkspace();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Email was not sent.");
    } finally { setBusy(false); }
  }

  async function updateLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingLead) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const oldEmail = String(editingLead.email ?? "").toLowerCase();
      const newEmail = editLeadForm.email.trim().toLowerCase();
      await api("/api/crm", "PATCH", {
        collection: "leads",
        id: editingLead.id,
        data: {
          contactName: editLeadForm.contactName.trim(),
          title: editLeadForm.title.trim(),
          email: newEmail,
          phone: editLeadForm.phone.trim(),
        },
      });
      const existingContact = workspace.contacts.find((item) =>
        item.accountId === editingLead.accountId &&
        String(item.email ?? "").toLowerCase() === oldEmail
      );
      if (existingContact) {
        await api("/api/crm", "PATCH", {
          collection: "contacts",
          id: existingContact.id,
          data: {
            name: editLeadForm.contactName.trim(),
            title: editLeadForm.title.trim(),
            email: newEmail,
            phone: editLeadForm.phone.trim(),
          },
        });
      } else if (editLeadForm.contactName.trim() || newEmail) {
        await api("/api/crm", "POST", {
          action: "create",
          collection: "contacts",
          data: {
            accountId: String(editingLead.accountId ?? ""),
            accountName: String(editingLead.companyName ?? ""),
            name: editLeadForm.contactName.trim(),
            title: editLeadForm.title.trim(),
            email: newEmail,
            phone: editLeadForm.phone.trim(),
          },
        });
      }
      setEditingLead(null);
      await loadWorkspace();
      setNotice("Lead and contact details updated.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update this lead.");
    } finally { setBusy(false); }
  }

  async function markReplied(lead: Row) {
    setBusy(true); setError(""); setNotice("");
    try {
      await api("/api/crm", "PATCH", {
        collection: "leads",
        id: lead.id,
        data: { status: "replied", sequenceApproved: false, sequenceStatus: "stopped", repliedAt: renderTime },
      });
      await loadWorkspace();
      setNotice("Lead marked as replied. Queued follow-ups were cancelled.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update the lead.");
    } finally { setBusy(false); }
  }

  async function suppressLead(lead: Row) {
    const email = String(lead.email ?? "");
    if (!email) return;
    setBusy(true); setError(""); setNotice("");
    try {
      await api("/api/crm", "POST", { action: "suppress", email, reason: "Do-not-contact requested or manually suppressed" });
      await loadWorkspace();
      setNotice("Address added to the suppression list. Queued follow-ups cancelled.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not suppress this address.");
    } finally { setBusy(false); }
  }

  const filteredLeads = useMemo(() => {
    const term = query.trim().toLowerCase();
    return workspace.leads.filter((lead) => lead.archived !== true && (!term ||
      [lead.companyName, lead.contactName, lead.email, lead.industry, lead.country]
        .some((value) => String(value ?? "").toLowerCase().includes(term))));
  }, [workspace.leads, query]);

  const activeDeals = workspace.deals.filter((deal) => deal.archived !== true && !["Closed Won", "Closed Lost"].includes(String(deal.stage)));
  const dueFollowups = workspace.followups.filter((item) => item.status === "queued" && Number(item.dueAt) <= renderTime);
  const openPipeline = activeDeals.reduce((total, deal) => total + Number(deal.value ?? 0), 0);
  const contactsVerified = workspace.contacts.filter((contact) => contact.emailStatus === "verified").length;
  const sentCount = workspace.activities.filter((item) => item.direction === "outbound" && item.result === "sent").length;
  const replyCount = workspace.activities.filter((item) => item.direction === "inbound").length;
  const recentCutoff = renderTime - 7 * 24 * 60 * 60 * 1000;
  const californiaLeads = workspace.leads.filter((lead) => /california|,\s*ca\b/i.test(String(lead.location ?? lead.state ?? lead.region ?? "")));
  const selectedView = tabViews[activeTab];

  if (!authorised) {
    return (
      <main className="min-h-screen bg-[#07111f] px-4 py-12 text-slate-100 sm:px-6">
        <div className="mx-auto max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">SPS NEXUS TECH · PRIVATE SALES SYSTEM</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Nexus CRM</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Owner-only customer acquisition workspace. Leads, deals, email activity and follow-up controls stay behind your private administrator token.</p>
          <section className="mt-8 rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <label htmlFor="crm-token" className="block text-sm font-medium">CRM administrator token</label>
            <input id="crm-token" type="password" autoComplete="off" value={adminToken} onChange={(event) => setAdminToken(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") void unlock(); }} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-cyan-400" placeholder="Enter OUTREACH_ADMIN_TOKEN" />
            <button onClick={unlock} disabled={busy || !adminToken.trim()} className="mt-4 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50">{busy ? "Checking access…" : "Unlock CRM"}</button>
            <p className="mt-4 text-xs leading-5 text-slate-500">The token is held in page memory only. It is not saved in local storage or cookies.</p>
          </section>
          {error && <p role="alert" className="mt-4 rounded-xl border border-rose-700/50 bg-rose-950/30 p-4 text-sm text-rose-200">{error}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#07111f] text-slate-100">
      <div className="min-h-screen lg:flex">
        <aside className="border-b border-slate-800 bg-[#091525] p-4 lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-64 lg:flex-col lg:border-b-0 lg:border-r">
          <a href="#" className="flex items-center gap-3 px-2 py-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300 font-bold text-slate-950">N</span><span><b className="block text-sm">Nexus CRM</b><small className="text-slate-500">SPS Nexus Tech</small></span></a>
          <p className="px-2 pb-2 pt-5 text-[10px] font-bold uppercase tracking-[.2em] text-slate-600">Workspace</p>
          <nav className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:flex lg:flex-col">
            {tabs.map((tab, index) => <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-lg px-3 py-2.5 text-left text-xs transition ${activeTab === tab ? "bg-cyan-300/10 font-semibold text-cyan-200 ring-1 ring-cyan-400/20" : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"}`}><span className="mr-2 text-cyan-500">{["◈","⌕","▤","♙","▥","✉","↗","◷","✳","▦","⚙"][index]}</span>{tab}</button>)}
          </nav>
          <div className="mt-auto hidden rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs lg:block"><p className="font-semibold text-slate-200">Outbound safety</p><p className="mt-1 text-slate-500">Human-led support only · US & UK</p><p className="mt-2 text-amber-300">Automation {workspace.automationPaused ? "paused" : "enabled"}</p></div>
        </aside>
        <div className="min-w-0 lg:ml-64 lg:flex-1">
        <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-5 border-b border-slate-800 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">SPS NEXUS TECH · SALES OPERATIONS</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Nexus CRM</h1>
            <p className="mt-1 text-sm text-slate-400">Direct-client acquisition · USA & UK · Human-led support outsourcing</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-3 py-2 text-xs ${outreach?.zoho?.connected ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-amber-500/30 bg-amber-500/10 text-amber-200"}`}>
              Zoho Mail: {outreach?.zoho?.connected ? "Connected" : "Not connected"}
            </span>
            <span className={`rounded-full border px-3 py-2 text-xs ${outreach?.config?.openAIConfigured ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-slate-700 bg-slate-900 text-slate-400"}`}>
              OpenAI drafts: {outreach?.config?.openAIConfigured ? "Ready" : "Not configured"}
            </span>
            <span className={`rounded-full border px-3 py-2 text-xs ${workspace.automationPaused ? "border-amber-500/30 bg-amber-500/10 text-amber-200" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"}`}>
              Auto follow-ups: {workspace.automationPaused ? "Paused" : "Active"}
            </span>
            <button onClick={toggleAutomation} disabled={busy || workspace.automationPaused} className="rounded-full border border-amber-500/40 px-4 py-2 text-xs font-semibold text-amber-200 disabled:opacity-50">
              {workspace.automationPaused ? "Follow-ups disabled" : "Pause follow-ups"}
            </button>
            {outreach?.sending && <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300">Emails today: {outreach.sending.sentToday ?? 0}/{outreach.sending.dailyLimit ?? 20}</span>}
            {outreach?.zoho?.connected && <button onClick={sendMailboxTest} disabled={busy} className="rounded-full border border-cyan-400/50 px-4 py-2 text-xs font-semibold text-cyan-200 disabled:opacity-50">Send mailbox test</button>}
            <button onClick={refresh} disabled={busy} className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold hover:border-slate-500 disabled:opacity-50">Refresh</button>
            <button onClick={() => { setAuthorised(false); setWorkspace(emptyWorkspace); setAdminToken(""); }} className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-slate-500">Lock</button>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4">
          <span className="mr-auto text-sm text-slate-400">{activeTab}<span className="ml-2 text-slate-600">/ Sales workspace</span></span>
          <div className="ml-auto flex flex-wrap gap-2">
            <button onClick={() => setShowLeadForm(true)} className="rounded-full border border-cyan-400/50 px-4 py-2 text-sm font-semibold text-cyan-200">+ Add lead</button>
            <button onClick={() => setShowDealForm(true)} className="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200">+ Add deal</button>
          </div>
        </div>

        {!outreach?.zoho?.connected && (
          <section className="mt-5 flex flex-col gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-amber-100">Connect the sales mailbox</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">{outreach?.zoho?.message ?? "The CRM needs Zoho Mail OAuth before it can send email. The configured sender is " + (outreach?.config?.senderAddress ?? "sales@iabhishekshukla.com") + "."}</p>
            </div>
            <button onClick={startZohoConnect} disabled={busy || !outreach?.config?.zohoOAuthConfigured} className="shrink-0 rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-50">{busy ? "Opening…" : "Connect Zoho Mail"}</button>
          </section>
        )}

        {showLeadForm && (
          <section className="mt-5 rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Add a company and decision-maker</h2>
              <button onClick={() => setShowLeadForm(false)} className="text-sm text-slate-400">Close</button>
            </div>
            <form onSubmit={createLead} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <input required value={leadForm.companyName} onChange={(e) => setLeadForm({ ...leadForm, companyName: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Company name *" />
              <input value={leadForm.website} onChange={(e) => setLeadForm({ ...leadForm, website: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Website" />
              <select value={leadForm.country} onChange={(e) => setLeadForm({ ...leadForm, country: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm"><option>United States</option><option>United Kingdom</option></select>
              <select value={leadForm.industry} onChange={(e) => setLeadForm({ ...leadForm, industry: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm">{industries.map((item) => <option key={item}>{item}</option>)}</select>
              <input value={leadForm.contactName} onChange={(e) => setLeadForm({ ...leadForm, contactName: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Decision-maker name" />
              <input value={leadForm.title} onChange={(e) => setLeadForm({ ...leadForm, title: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Job title" />
              <input type="email" value={leadForm.email} onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Verified business email (optional)" />
              <input value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Phone (optional)" />
              <input value={leadForm.source} onChange={(e) => setLeadForm({ ...leadForm, source: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Source (e.g. website research)" />
              <textarea value={leadForm.notes} onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })} rows={3} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm sm:col-span-2 lg:col-span-3" placeholder="Verified company context, source URL, qualification notes..." />
              <button type="submit" disabled={busy} className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50 sm:col-span-2 lg:col-span-3">{busy ? "Saving…" : "Save company, contact and lead"}</button>
            </form>
            <p className="mt-3 text-xs text-slate-500">Add a company before you know its decision-maker if needed. Only enter a verified business contact email; do not guess personal emails. USA/UK only, and exclude BPOs, brokers, staffing firms and resellers from the client pipeline.</p>
          </section>
        )}

        {showDealForm && (
          <section className="mt-5 rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Create a sales opportunity</h2>
              <button onClick={() => setShowDealForm(false)} className="text-sm text-slate-400">Close</button>
            </div>
            <form onSubmit={createDeal} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <select required value={dealForm.leadId} onChange={(e) => setDealForm({ ...dealForm, leadId: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm sm:col-span-2"><option value="">Select lead *</option>{workspace.leads.map((lead) => <option key={lead.id} value={lead.id}>{String(lead.companyName ?? lead.email)}</option>)}</select>
              <input required type="number" min="0" value={dealForm.value} onChange={(e) => setDealForm({ ...dealForm, value: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" placeholder="Estimated value" />
              <select value={dealForm.currency} onChange={(e) => setDealForm({ ...dealForm, currency: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm"><option>USD</option><option>GBP</option></select>
              <select value={dealForm.stage} onChange={(e) => setDealForm({ ...dealForm, stage: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm">{stages.map((stage) => <option key={stage}>{stage}</option>)}</select>
              <input type="date" value={dealForm.expectedCloseDate} onChange={(e) => setDealForm({ ...dealForm, expectedCloseDate: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm" />
              <button type="submit" disabled={busy} className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50 sm:col-span-2 lg:col-span-5">{busy ? "Saving…" : "Add to pipeline"}</button>
            </form>
          </section>
        )}

        {selectedView === "Overview" && (
          <section className="mt-6">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {[
                ["Discovered companies", workspace.accounts.filter((x) => x.archived !== true).length],
                ["Qualified leads", workspace.leads.filter((x) => x.archived !== true && ["qualified", "hot", "warm"].includes(String(x.qualification ?? "").toLowerCase())).length],
                ["New this week", workspace.leads.filter((x) => Number(x.createdAt ?? 0) >= recentCutoff).length],
                ["Contacts verified", contactsVerified],
                ["Emails sent", sentCount],
                ["Replies", replyCount],
                ["Open opportunities", activeDeals.length],
                ["Follow-ups due", dueFollowups.length],
                ["Pipeline value", Object.entries(activeDeals.reduce((totals, deal) => { const currency = String(deal.currency ?? "USD"); totals[currency] = (totals[currency] ?? 0) + Number(deal.value ?? 0); return totals; }, {} as Record<string, number>)).map(([currency, total]) => money(total, currency)).join(" · ") || "—"],
              ].map(([label, value]) => <div key={String(label)} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"><p className="text-xs uppercase tracking-wider text-slate-500">{label}</p><p className="mt-3 text-2xl font-semibold tabular-nums">{value}</p></div>)}
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="font-semibold">Territory mix</h2><p className="mt-1 text-xs text-slate-500">US and UK are primary territories. California is the first US priority; no fixed California quota.</p>
                <div className="mt-5 space-y-4">{[["United States",usTarget,workspace.leads.filter(x => String(x.country ?? "") === "United States").length],["United Kingdom",100-usTarget,workspace.leads.filter(x => String(x.country ?? "") === "United Kingdom").length]].map(([label,pct,count])=><div key={String(label)}><div className="mb-1 flex justify-between text-xs"><span>{label}</span><span className="text-slate-400">{count} records · {pct}% discovery target</span></div><div className="h-1.5 rounded-full bg-slate-800"><div className="h-full rounded-full bg-cyan-400" style={{width:`${pct}%`}} /></div></div>)}</div>
                <label className="mt-4 block text-xs text-slate-400">US share of discovery target: {usTarget}%<input aria-label="US share of discovery target" type="range" min="0" max="100" value={usTarget} onChange={event=>setUsTarget(Number(event.target.value))} className="mt-2 w-full accent-cyan-300" /></label>
                <p className="mt-3 text-xs text-slate-500">California priority within US: {californiaLeads.length} identified records. This view does not infer location when missing.</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                <div className="flex items-center justify-between"><h2 className="font-semibold">Latest leads</h2><button onClick={() => setActiveTab("Lead Discovery")} className="text-xs text-cyan-300">View all →</button></div>
                <div className="mt-4 divide-y divide-slate-800">
                  {workspace.leads.filter((x) => x.archived !== true).slice(0, 6).map((lead) => <div key={lead.id} className="flex items-center justify-between gap-3 py-3"><div className="min-w-0"><p className="truncate text-sm font-medium">{String(lead.companyName ?? "Company")}</p><p className="truncate text-xs text-slate-500">{String(lead.contactName ?? lead.email ?? "")}</p></div><span className={`rounded-full border px-2.5 py-1 text-[11px] ${statusClass(lead.status)}`}>{String(lead.status ?? "new")}</span></div>)}
                  {!workspace.leads.length && <p className="py-8 text-sm text-slate-500">No leads yet. Add your first verified target company.</p>}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                <div className="flex items-center justify-between"><h2 className="font-semibold">Next follow-ups</h2><button onClick={() => setActiveTab("Follow-ups")} className="text-xs text-cyan-300">View queue →</button></div>
                <div className="mt-4 divide-y divide-slate-800">
                  {workspace.followups.filter((x) => x.status === "queued").sort((a,b) => Number(a.dueAt)-Number(b.dueAt)).slice(0,6).map((item) => <div key={item.id} className="flex items-center justify-between gap-3 py-3"><div className="min-w-0"><p className="truncate text-sm font-medium">{String(item.recipient)}</p><p className="text-xs text-slate-500">Step {String(item.step)} · due {dateLabel(item.dueAt)}</p></div><span className={`rounded-full border px-2.5 py-1 text-[11px] ${statusClass(item.status)}`}>queued</span></div>)}
                  {!workspace.followups.some((x) => x.status === "queued") && <p className="py-8 text-sm text-slate-500">No follow-ups are queued. Approve a sequence when sending a first email.</p>}
                </div>
              </div>
            </div>
          </section>
        )}

        {selectedView === "Discovery" && <section className="mt-6 grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6"><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Prospect discovery</p><h2 className="mt-2 text-xl font-semibold">Build a source-backed target list</h2><p className="mt-2 text-sm text-slate-400">Search providers are not connected to this website. No mock leads are returned. Record public evidence and its checked date for every imported company.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">{["Apollo","Coldlytics","TinyFish","RocketReach"].map(name=><div key={name} className="rounded-xl border border-slate-800 bg-slate-950 p-4"><b className="text-sm">{name}</b><p className="mt-1 text-xs text-slate-500">Not connected · server-side credentials and verified API setup required</p></div>)}</div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2"><input className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" placeholder="Keyword / industry" /><select className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm"><option>California first · USA · UK</option><option>California</option><option>Rest of USA</option><option>United Kingdom</option></select><select className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm"><option>Any company size (unverified)</option><option>Size not available until sourced</option></select><input type="number" min="1" max="100" defaultValue="20" className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" aria-label="Lead count target" /></div>
          <p className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs leading-5 text-amber-100">Paid search / enrichment disabled pending documented provider endpoints, server credentials, and owner confirmation of estimated credit cost. No actions are simulated.</p><button onClick={()=>{setShowLeadForm(true)}} className="mt-4 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950">Add a researched company manually</button></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6"><h2 className="font-semibold">Review & qualification</h2><p className="mt-2 text-sm text-slate-400">Score only after evidence is reviewed. No automatic qualification is inferred from missing data.</p>{workspace.leads.slice(0,8).map(lead=><div key={lead.id} className="mt-3 rounded-xl border border-slate-800 bg-slate-950 p-3"><div className="flex justify-between"><b className="text-sm">{String(lead.companyName ?? "Company")}</b><span className="text-xs text-cyan-300">{String(lead.score ?? "Unscored")}</span></div><p className="mt-1 text-xs text-slate-500">Service fit · need evidence · decision-maker · timing · freshness</p><p className="mt-1 truncate text-xs text-slate-400">{String(lead.sourceUrl ?? lead.source ?? "Source evidence not recorded")}</p></div>)}</div>
        </section>}
        {selectedView === "Contacts" && <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5"><h2 className="text-lg font-semibold">Professional contacts</h2><p className="mt-1 text-sm text-slate-500">Public business contacts only. Invalid, catch-all, suppressed and unverified addresses must not be sent to.</p><div className="mt-4 divide-y divide-slate-800">{workspace.contacts.map(contact=><div key={contact.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span>{String(contact.name ?? "Name not found")} · {String(contact.title ?? "Role unverified")}</span><span className="text-slate-400">{String(contact.email ?? "No email")} · {String(contact.emailStatus ?? "unverified")}</span></div>)}</div></section>}
        {selectedView === "Conversations" && <section className="mt-6 grid min-h-[440px] gap-4 lg:grid-cols-[.8fr_1.2fr]"><div className="rounded-2xl border border-slate-800 bg-slate-900 p-5"><h2 className="font-semibold">Inbox & conversations</h2><p className="mt-2 text-sm text-slate-500">{outreach?.zoho?.connected ? "Mailbox connection available; inbox sync is not implemented." : "Zoho OAuth not connected. Connect the authorised sales mailbox to enable inbox sync."}</p><input value={query} onChange={e=>setQuery(e.target.value)} className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" placeholder="Search contacts and companies" /></div><div className="rounded-2xl border border-slate-800 bg-slate-900 p-6"><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Conversation detail</p><h3 className="mt-3 font-semibold">No synced thread selected</h3><p className="mt-2 text-sm leading-6 text-slate-500">Messages are not fetched or marked read by this view. Inbox/Sent synchronization and safe thread replies require a verified Zoho Mail API integration.</p></div></section>}
        {selectedView === "Campaigns" && <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6"><h2 className="text-lg font-semibold">Outreach campaigns</h2><p className="mt-2 text-sm text-slate-400">Human-led customer support outsourcing only. Campaign delivery remains manual and individually approved.</p><div className="mt-5 grid gap-3 md:grid-cols-3"><div className="rounded-xl border border-slate-800 bg-slate-950 p-4">Initial email <b className="block mt-2">{sentCount} sent</b></div><div className="rounded-xl border border-slate-800 bg-slate-950 p-4">Reply monitoring <b className="block mt-2">Zoho status: {outreach?.zoho?.connected ? "Connected" : "Not connected"}</b></div><div className="rounded-xl border border-slate-800 bg-slate-950 p-4">Follow-up rule <b className="block mt-2">One follow-up · 3 hours</b></div></div></section>}
        {selectedView === "Assistant" && <section className="mt-6 max-w-3xl rounded-2xl border border-slate-800 bg-slate-900 p-6"><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Sales assistant</p><h2 className="mt-2 text-xl font-semibold">Grounded account research & drafts</h2><p className="mt-2 text-sm text-slate-400">{outreach?.config?.openAIConfigured ? "Assistant API is configured for drafts. Only provide verified source material and review every output." : "Unavailable: OPENAI_API_KEY is not configured on the server. No sample response is shown."}</p><textarea disabled rows={4} className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm disabled:opacity-60" placeholder="Select a company and add verified public research to prepare a grounded question or draft." /></section>}
        {selectedView === "Reports" && <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6"><h2 className="text-lg font-semibold">Sales reports</h2><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Companies",workspace.accounts.length],["Contacts verified",contactsVerified],["Replies",replyCount]].map(([label,value])=><div key={String(label)} className="rounded-xl border border-slate-800 bg-slate-950 p-4"><p className="text-xs text-slate-500">{label}</p><b className="mt-2 block text-2xl">{value}</b></div>)}</div><p className="mt-4 text-xs text-slate-500">Reports reflect stored CRM records only; missing data is not estimated.</p></section>}
        {selectedView === "Settings" && <section className="mt-6 grid gap-4 lg:grid-cols-2"><div className="rounded-2xl border border-slate-800 bg-slate-900 p-5"><h2 className="font-semibold">Integrations & runtime</h2><p className="mt-3 text-sm text-slate-400">Zoho Mail: {outreach?.zoho?.connected ? "Connected" : "Not connected"} · OpenAI: {outreach?.config?.openAIConfigured ? "Configured" : "Unavailable"} · Follow-up automation: {workspace.automationPaused ? "Paused by default" : "Enabled"}</p><p className="mt-3 text-xs text-slate-500">Scheduler health and API provider adapters are not currently exposed. Credentials are server-side only.</p></div><div className="rounded-2xl border border-slate-800 bg-slate-900 p-5"><h2 className="font-semibold">Discovery geography</h2><p className="mt-2 text-sm text-slate-400">Adjust the primary US/UK discovery split on the dashboard. California is prioritized within US discovery, without a fixed share or quota.</p><p className="mt-3 text-xs text-slate-500">California includes Bay Area, Los Angeles/Orange County, San Diego, Sacramento, Inland Empire and other CA metros.</p></div></section>}

        {selectedView === "Accounts" && (
          <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">Accounts</h2><p className="text-xs text-slate-500">{workspace.accounts.length} records</p></div>
            <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="text-xs uppercase tracking-wider text-slate-500"><tr><th className="pb-3">Company</th><th className="pb-3">Industry</th><th className="pb-3">Country</th><th className="pb-3">Website</th><th className="pb-3">Source</th></tr></thead><tbody className="divide-y divide-slate-800">{workspace.accounts.filter((x) => x.archived !== true).map((account) => <tr key={account.id}><td className="py-3 font-medium">{String(account.name ?? "—")}</td><td className="py-3 text-slate-400">{String(account.industry ?? "—")}</td><td className="py-3 text-slate-400">{String(account.country ?? "—")}</td><td className="py-3 text-cyan-300">{String(account.website ?? "—")}</td><td className="py-3 text-slate-400">{String(account.source ?? "—")}</td></tr>)}</tbody></table>{!workspace.accounts.length && <p className="py-10 text-center text-sm text-slate-500">Accounts will appear here when you add leads.</p>}</div>
          </section>
        )}

        {selectedView === "Leads" && (
          <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">Leads and decision-makers</h2><input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full max-w-xs rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm" placeholder="Search company, contact, email…" /></div>
            <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[1050px] text-left text-sm"><thead className="text-xs uppercase tracking-wider text-slate-500"><tr><th className="pb-3">Company / Contact</th><th className="pb-3">Country</th><th className="pb-3">Industry</th><th className="pb-3">Email</th><th className="pb-3">Status</th><th className="pb-3">Next action</th><th className="pb-3">Manage</th></tr></thead><tbody className="divide-y divide-slate-800">{filteredLeads.filter((x) => x.archived !== true).map((lead) => <tr key={lead.id}><td className="py-3"><p className="font-medium">{String(lead.companyName ?? "—")}</p><p className="mt-1 text-xs text-slate-500">{String(lead.contactName ?? "Contact not added")} · {String(lead.title ?? "")}</p></td><td className="py-3 text-slate-400">{String(lead.country ?? "—")}</td><td className="py-3 text-slate-400">{String(lead.industry ?? "—")}</td><td className="py-3 text-slate-300">{String(lead.email ?? "—")}</td><td className="py-3"><span className={`rounded-full border px-2.5 py-1 text-[11px] ${statusClass(lead.status)}`}>{String(lead.status ?? "new")}</span></td><td className="py-3 text-slate-400">{dateLabel(lead.lastContactedAt)}</td><td className="py-3"><div className="flex flex-wrap gap-2"><button onClick={() => { setEditingLead(lead); setEditLeadForm({ contactName: String(lead.contactName ?? ""), title: String(lead.title ?? ""), email: String(lead.email ?? ""), phone: String(lead.phone ?? "") }); }} className="text-xs font-semibold text-slate-200">Edit</button><button disabled={!String(lead.email ?? "").trim()} onClick={() => { setSelectedLead(lead); setEmailContext(String(lead.notes ?? "")); setEmailBody(""); setConfirmedContact(false); }} className="text-xs font-semibold text-cyan-300 disabled:cursor-not-allowed disabled:text-slate-600">{String(lead.email ?? "").trim() ? "Email" : "Add email first"}</button><button onClick={() => void markReplied(lead)} className="text-xs text-slate-300">Replied</button><button onClick={() => void suppressLead(lead)} className="text-xs text-rose-300">Do not contact</button></div></td></tr>)}</tbody></table>{!filteredLeads.length && <p className="py-10 text-center text-sm text-slate-500">No matching leads.</p>}</div>
          </section>
        )}

        {selectedView === "Pipeline" && (
          <section className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {stages.map((stage) => {
              const items = workspace.deals.filter((deal) => deal.archived !== true && deal.stage === stage);
              return <div key={stage} className="min-h-48 rounded-2xl border border-slate-800 bg-slate-900 p-4"><div className="flex items-center justify-between"><h3 className="text-sm font-semibold">{stage}</h3><span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-400">{items.length}</span></div><div className="mt-3 space-y-2">{items.map((deal) => <div key={deal.id} className="rounded-xl border border-slate-700 bg-slate-950 p-3"><p className="text-sm font-medium">{String(deal.companyName ?? "Company")}</p><p className="mt-1 text-sm text-cyan-200">{money(deal.value, deal.currency)}</p><p className="mt-1 text-xs text-slate-500">Expected close: {String(deal.expectedCloseDate ?? "—")}</p></div>)}</div></div>;
            })}
          </section>
        )}

        {selectedView === "Follow-ups" && (
          <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">Follow-up queue</h2><p className="text-xs text-slate-500">Approved sequences only · one message per worker run</p></div>
            <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="text-xs uppercase tracking-wider text-slate-500"><tr><th className="pb-3">Recipient</th><th className="pb-3">Step</th><th className="pb-3">Due date</th><th className="pb-3">Status</th><th className="pb-3">Subject</th></tr></thead><tbody className="divide-y divide-slate-800">{[...workspace.followups].sort((a,b) => Number(a.dueAt)-Number(b.dueAt)).map((item) => <tr key={item.id}><td className="py-3">{String(item.recipient ?? "—")}</td><td className="py-3 text-slate-400">{String(item.step ?? "—")}</td><td className="py-3 text-slate-400">{dateLabel(item.dueAt)}</td><td className="py-3"><span className={`rounded-full border px-2.5 py-1 text-[11px] ${statusClass(item.status)}`}>{String(item.status ?? "—")}</span></td><td className="py-3 text-slate-400">{String(item.subject ?? "—")}</td></tr>)}</tbody></table>{!workspace.followups.length && <p className="py-10 text-center text-sm text-slate-500">No follow-ups have been created yet.</p>}</div>
          </section>
        )}

        {selectedView === "Activity" && (
          <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-lg font-semibold">Email and activity history</h2>
            <div className="mt-4 divide-y divide-slate-800">{[...workspace.activities].sort((a,b) => Number(b.occurredAt)-Number(a.occurredAt)).slice(0,100).map((item) => <div key={item.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="truncate text-sm font-medium">{String(item.subject ?? item.type ?? "Activity")}</p><p className="mt-1 truncate text-xs text-slate-500">{String(item.recipient ?? item.leadId ?? "")} · {String(item.direction ?? "")}</p></div><div className="flex items-center gap-3"><span className={`rounded-full border px-2.5 py-1 text-[11px] ${statusClass(item.result)}`}>{String(item.result ?? "logged")}</span><span className="text-xs text-slate-500">{dateLabel(item.occurredAt)}</span></div></div>)}{!workspace.activities.length && <p className="py-10 text-center text-sm text-slate-500">Email sends and CRM actions will appear here.</p>}</div>
          </section>
        )}

        {editingLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6">
            <section className="w-full max-w-xl rounded-3xl border border-slate-700 bg-slate-950 p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div><p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Update decision-maker</p><h2 className="mt-2 text-xl font-semibold">{String(editingLead.companyName ?? "Lead")}</h2></div>
                <button onClick={() => setEditingLead(null)} className="text-sm text-slate-400">Close</button>
              </div>
              <form onSubmit={updateLead} className="mt-5 grid gap-3">
                <input value={editLeadForm.contactName} onChange={(e) => setEditLeadForm({ ...editLeadForm, contactName: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm" placeholder="Decision-maker name" />
                <input value={editLeadForm.title} onChange={(e) => setEditLeadForm({ ...editLeadForm, title: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm" placeholder="Job title" />
                <input type="email" value={editLeadForm.email} onChange={(e) => setEditLeadForm({ ...editLeadForm, email: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm" placeholder="Verified business email (optional)" />
                <input value={editLeadForm.phone} onChange={(e) => setEditLeadForm({ ...editLeadForm, phone: e.target.value })} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm" placeholder="Phone (optional)" />
                <button type="submit" disabled={busy} className="mt-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50">{busy ? "Saving…" : "Save contact details"}</button>
              </form>
              <p className="mt-3 text-xs leading-5 text-slate-500">A verified business email is required before the CRM can send to this lead.</p>
            </section>
          </div>
        )}

        {selectedLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6">
            <section className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-950 p-5 shadow-2xl sm:p-7">
              <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Compose business email</p><h2 className="mt-2 text-xl font-semibold">{String(selectedLead.companyName ?? "Company")}</h2><p className="mt-1 text-sm text-slate-400">To: {String(selectedLead.email ?? "")} · From: {String(outreach?.config?.senderAddress ?? "sales@iabhishekshukla.com")}</p></div><button onClick={() => setSelectedLead(null)} className="text-sm text-slate-400">Close</button></div>
              <label className="mt-5 block text-sm font-medium">Verified company context</label>
              <textarea value={emailContext} onChange={(e) => setEmailContext(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm" placeholder="Only facts verified from the company's public website or other reliable source." />
              <div className="mt-4 flex flex-wrap items-center gap-3"><button onClick={generateDraft} disabled={busy || !outreach?.config?.openAIConfigured} className="rounded-full border border-cyan-400/50 px-4 py-2.5 text-sm font-semibold text-cyan-200 disabled:opacity-50">{busy ? "Generating…" : "Draft with OpenAI"}</button><span className="text-xs text-slate-500">Model: {String(outreach?.config?.model ?? "not configured")}</span></div>
              <label className="mt-5 block text-sm font-medium">Subject</label>
              <input value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm" />
              <label className="mt-4 block text-sm font-medium">Message body</label>
              <textarea value={emailBody} onChange={(e) => setEmailBody(e.target.value)} rows={12} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm leading-6" placeholder="Generate a draft or write your email. Include an opt-out line." />
              <label className="mt-4 flex items-start gap-3 text-sm leading-6 text-slate-300"><input type="checkbox" checked={confirmedContact} onChange={(e) => setConfirmedContact(e.target.checked)} className="mt-1 accent-cyan-300" />I verified this public business contact and reviewed the recipient, company references and email wording.</label>
              <label className="mt-3 flex items-start gap-3 text-sm leading-6 text-slate-300"><input type="checkbox" checked={approveSequence} onChange={(e) => setApproveSequence(e.target.checked)} className="mt-1 accent-cyan-300" />I approve exactly one automatic follow-up, scheduled about 3 hours after this email. It must be cancelled on reply, bounce or opt-out.</label>
              <div className="mt-5 flex flex-wrap justify-end gap-3"><button onClick={() => setSelectedLead(null)} className="rounded-full border border-slate-700 px-5 py-3 text-sm">Cancel</button><button onClick={sendEmail} disabled={busy || !outreach?.zoho?.connected || !confirmedContact || !emailSubject.trim() || emailBody.trim().length < 30 || !/unsubscribe|opt[- ]?out|remove this address/i.test(emailBody)} className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-40">{busy ? "Sending…" : "Send this email"}</button></div>
              <p className="mt-4 text-xs leading-5 text-slate-500">The first email is always individually reviewed. Automatic follow-ups are paused by default and queued only after explicit approval. GitHub scheduled delivery is approximate, not exact-to-the-second.</p>
            </section>
          </div>
        )}

        {notice && <p role="status" className="fixed bottom-5 right-5 z-[60] max-w-xl rounded-xl border border-emerald-700/50 bg-emerald-950 p-4 text-sm text-emerald-200 shadow-xl">{notice}</p>}
        {error && <p role="alert" className="fixed bottom-5 right-5 z-[60] max-w-xl rounded-xl border border-rose-700/50 bg-rose-950 p-4 text-sm text-rose-200 shadow-xl">{error}</p>}
        <footer className="mt-10 border-t border-slate-800 py-5 text-xs text-slate-600">SPS Nexus Tech · Private CRM · Internal business use only</footer>
      </div>
      </div>
      </div>
    </main>
  );
}
