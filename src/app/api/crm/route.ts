import { randomUUID } from "node:crypto";
import {
  getCrmRecord,
  isCrmDatabaseConfigured,
  listCrmRecords,
  saveCrmRecord,
  type CrmRecord,
} from "@/lib/crmStore";
import { isOutreachAdmin } from "@/lib/outreachServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const collections = ["accounts", "leads", "contacts", "deals", "activities", "followups", "suppressions"] as const;
type Collection = (typeof collections)[number];

function jsonError(message: string, status = 400) {
  return Response.json({ error: message }, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

function validCollection(value: unknown): value is Collection {
  return typeof value === "string" && collections.includes(value as Collection);
}

function validEmail(value: unknown): value is string {
  return typeof value === "string" &&
    value.length <= 254 &&
    /^[A-Z0-9.!#$%&'*+/=?^`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(value);
}

async function isSuppressed(email: string) {
  const rows = await listCrmRecords("suppressions", 1000);
  const target = email.trim().toLowerCase();
  return rows.some((row) => String(row.email ?? "").toLowerCase() === target);
}

async function cancelQueuedFollowups(leadId: string, reason: string) {
  const followups = await listCrmRecords("followups", 1000);
  await Promise.all(followups
    .filter((item) => item.leadId === leadId && item.status === "queued")
    .map((item) => saveCrmRecord("followups", {
      ...item,
      status: "cancelled",
      cancelReason: reason,
      cancelledAt: Date.now(),
    }, item.id)));
}

async function workspace() {
  const [accounts, leads, contacts, deals, activities, followups, suppressions, automationSettings] = await Promise.all([
    listCrmRecords("accounts", 500),
    listCrmRecords("leads", 500),
    listCrmRecords("contacts", 500),
    listCrmRecords("deals", 500),
    listCrmRecords("activities", 500),
    listCrmRecords("followups", 500),
    listCrmRecords("suppressions", 500),
    getCrmRecord("private_settings", "crm_automation"),
  ]);
  return {
    accounts, leads, contacts, deals, activities, followups, suppressions,
    automationPaused: automationSettings?.paused !== false,
  };
}

export async function GET(request: Request) {
  if (!isOutreachAdmin(request)) return jsonError("Unauthorised.", 401);
  if (!isCrmDatabaseConfigured()) return jsonError("CRM database is not configured. Add FIREBASE_SERVICE_ACCOUNT_JSON to the server environment.", 503);

  try {
    const collection = new URL(request.url).searchParams.get("collection");
    if (collection) {
      if (!validCollection(collection)) return jsonError("Unsupported CRM collection.");
      const records = await listCrmRecords(collection, 500);
      return Response.json({ records }, { headers: { "Cache-Control": "private, no-store" } });
    }
    const data = await workspace();
    return Response.json(data, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Could not load CRM records.", 502);
  }
}

export async function POST(request: Request) {
  if (!isOutreachAdmin(request)) return jsonError("Unauthorised.", 401);
  if (!isCrmDatabaseConfigured()) return jsonError("CRM database is not configured. Add FIREBASE_SERVICE_ACCOUNT_JSON to the server environment.", 503);

  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return jsonError("Invalid request body.");
  }

  try {
    if (payload.action === "pause-automation") {
      if (typeof payload.paused !== "boolean") return jsonError("The automation pause state must be true or false.");
      if (payload.paused === false) {
        return jsonError("Scheduled follow-up sending is disabled until reply, bounce, opt-out and idempotency safeguards are verified.", 409);
      }
      const saved = await saveCrmRecord("private_settings", {
        paused: payload.paused,
        changedAt: Date.now(),
      }, "crm_automation");
      return Response.json({
        paused: saved.paused === true,
        message: saved.paused === true ? "Automatic follow-ups paused." : "Automatic follow-ups enabled.",
      }, { headers: { "Cache-Control": "private, no-store" } });
    }

    if (payload.action === "create") {
      const collection = payload.collection;
      if (!validCollection(collection)) return jsonError("Choose a valid CRM module.");
      const data = payload.data;
      if (!data || typeof data !== "object" || Array.isArray(data)) return jsonError("Record details are required.");
      const record = data as Record<string, unknown>;

      if (collection === "leads") {
        const email = String(record.email ?? "").trim().toLowerCase();
        if (email && !validEmail(email)) return jsonError("Enter a valid business email or leave it blank until verified.");
        if (email && await isSuppressed(email)) return jsonError("This email address is on the suppression list and cannot be contacted.", 409);
        if (email) {
          const existing = await listCrmRecords("leads", 1000);
          if (existing.some((item) => String(item.email ?? "").toLowerCase() === email && item.archived !== true)) {
            return jsonError("A lead with this email address already exists.", 409);
          }
        }
        record.email = email;
      }

      const now = Date.now();
      const created = await saveCrmRecord(collection, {
        ...record,
        createdAt: now,
        archived: false,
      });
      return Response.json({ record: created }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
    }

    if (payload.action === "record-email") {
      const leadId = typeof payload.leadId === "string" ? payload.leadId : "";
      const recipient = typeof payload.recipient === "string" ? payload.recipient.trim().toLowerCase() : "";
      const subject = typeof payload.subject === "string" ? payload.subject.trim().slice(0, 180) : "";
      const body = typeof payload.body === "string" ? payload.body.trim().slice(0, 5000) : "";
      if (!leadId || !validEmail(recipient) || !subject || body.length < 20) return jsonError("Email activity details are incomplete.");
      const lead = await getCrmRecord("leads", leadId);
      if (!lead || String(lead.email ?? "").toLowerCase() !== recipient) return jsonError("The lead and recipient do not match.", 409);
      if (await isSuppressed(recipient)) return jsonError("This recipient is suppressed. Do not send further messages.", 409);

      const now = Date.now();
      const activity = await saveCrmRecord("activities", {
        type: "email",
        direction: "outbound",
        leadId,
        accountId: String(lead.accountId ?? ""),
        recipient,
        subject,
        body,
        occurredAt: now,
        result: "sent",
      });

      const sequenceApproved = payload.sequenceApproved === true;
      await saveCrmRecord("leads", {
        ...lead,
        status: "contacted",
        lastContactedAt: now,
        lastEmailSubject: subject,
        lastEmailBody: body,
        sequenceApproved,
        sequenceStatus: sequenceApproved ? "active" : "not-approved",
        followUpStep: 0,
      }, leadId);

      const queued: CrmRecord[] = [];
      if (sequenceApproved) {
        const firstName = String(lead.contactName ?? lead.name ?? "").trim().split(/\s+/)[0] || "there";
        const company = String(lead.companyName ?? "your team");
        const common = [
          `Hi ${firstName},`,
          "",
          `I wanted to follow up on my earlier note about human-led customer support for ${company}.`,
          "",
          "Would a brief conversation be useful to understand whether additional customer support capacity is something your team may need?",
          "",
          "Regards,",
          "Abhishek Shukla",
          "SPS Nexus Tech",
          "https://www.iabhishekshukla.com",
          "",
          "If this is not relevant, reply unsubscribe and I will not contact you again.",
        ].join("\n");
        queued.push(await saveCrmRecord("followups", {
            leadId,
            accountId: String(lead.accountId ?? ""),
            recipient,
            subject: subject.startsWith("Re:") ? subject : `Re: ${subject}`,
            body: common,
            step: 1,
            dueAt: now + 3 * 60 * 60 * 1000,
            status: "queued",
            approved: true,
            createdAt: now,
          }));
      }

      return Response.json({ activity, followups: queued }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
    }

    if (payload.action === "suppress") {
      const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
      if (!validEmail(email)) return jsonError("Enter a valid email address.");
      const reason = typeof payload.reason === "string" ? payload.reason.trim().slice(0, 200) : "Manual suppression";
      const existing = await listCrmRecords("suppressions", 1000);
      const match = existing.find((item) => String(item.email ?? "").toLowerCase() === email);
      const suppression = await saveCrmRecord("suppressions", {
        email,
        reason,
        createdAt: Date.now(),
      }, match?.id ?? randomUUID());

      const leads = await listCrmRecords("leads", 1000);
      const affected = leads.filter((item) => String(item.email ?? "").toLowerCase() === email);
      await Promise.all(affected.map(async (lead) => {
        await saveCrmRecord("leads", {
          ...lead,
          doNotContact: true,
          sequenceApproved: false,
          sequenceStatus: "stopped",
          status: "do-not-contact",
        }, lead.id);
        await cancelQueuedFollowups(lead.id, "Suppressed address");
      }));
      return Response.json({ suppression, updatedLeads: affected.length }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
    }

    return jsonError("Unsupported CRM action.");
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Could not save CRM record.", 502);
  }
}

export async function PATCH(request: Request) {
  if (!isOutreachAdmin(request)) return jsonError("Unauthorised.", 401);
  if (!isCrmDatabaseConfigured()) return jsonError("CRM database is not configured.", 503);
  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return jsonError("Invalid request body.");
  }

  const collection = payload.collection;
  const id = typeof payload.id === "string" ? payload.id : "";
  const data = payload.data;
  if (!validCollection(collection) || !id || !data || typeof data !== "object" || Array.isArray(data)) {
    return jsonError("A valid module, record ID and update are required.");
  }

  try {
    const current = await getCrmRecord(collection, id);
    if (!current) return jsonError("Record not found.", 404);
    const suppliedPatch = data as Record<string, unknown>;
    if (Object.keys(suppliedPatch).length > 30 || ["id", "createdAt", "archived", "archivedAt"].some((key) => key in suppliedPatch)) {
      return jsonError("Update contains protected fields or too many values.");
    }
    const editableFields: Record<Collection, string[]> = {
      accounts: ["name", "website", "country", "industry", "source", "sourceUrl", "evidenceSummary", "checkedAt", "notes", "location", "state"],
      leads: ["companyName", "website", "country", "industry", "contactName", "title", "email", "phone", "source", "sourceUrl", "evidenceSummary", "checkedAt", "notes", "status", "qualification", "score", "location", "state", "lastContactedAt", "lastEmailSubject", "lastEmailBody", "sequenceApproved", "sequenceStatus", "repliedAt", "doNotContact", "followUpStep"],
      contacts: ["accountId", "accountName", "name", "title", "email", "phone", "emailStatus", "sourceUrl", "checkedAt"],
      deals: ["leadId", "accountId", "companyName", "value", "currency", "stage", "expectedCloseDate", "status"],
      activities: ["type", "direction", "leadId", "accountId", "recipient", "subject", "body", "occurredAt", "result"],
      followups: ["status", "cancelReason", "cancelledAt"],
      suppressions: ["reason"],
    };
    const patch = Object.fromEntries(Object.entries(suppliedPatch).filter(([key]) => editableFields[collection].includes(key)));
    if (Object.keys(patch).length !== Object.keys(suppliedPatch).length) return jsonError("Update contains unsupported fields.");
    if (collection === "leads" && patch.sequenceApproved === true) {
      return jsonError("Sequence approval is recorded only by the individually reviewed outreach flow.", 409);
    }
    if (collection === "leads" && patch.doNotContact === false) {
      return jsonError("A suppressed lead cannot be re-enabled from a record edit.", 409);
    }

    if (collection === "leads" && typeof patch.email === "string") {
      const email = patch.email.trim().toLowerCase();
      if (email && !validEmail(email)) return jsonError("Enter a valid lead email or leave it blank.");
      if (email && await isSuppressed(email)) return jsonError("This address is suppressed.", 409);
      if (email) {
        const others = await listCrmRecords("leads", 1000);
        if (others.some((item) => item.id !== id && String(item.email ?? "").toLowerCase() === email && item.archived !== true)) {
          return jsonError("Another lead already uses this email address.", 409);
        }
      }
      patch.email = email;
    }

    const updated = await saveCrmRecord(collection, { ...current, ...patch }, id);
    if (collection === "leads" && (
      patch.status === "replied" ||
      patch.status === "do-not-contact" ||
      patch.doNotContact === true ||
      patch.sequenceApproved === false
    )) {
      await cancelQueuedFollowups(id, patch.status === "replied" ? "Reply received" : "Sequence stopped");
    }
    return Response.json({ record: updated }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Could not update CRM record.", 502);
  }
}

export async function DELETE(request: Request) {
  if (!isOutreachAdmin(request)) return jsonError("Unauthorised.", 401);
  if (!isCrmDatabaseConfigured()) return jsonError("CRM database is not configured.", 503);
  const url = new URL(request.url);
  const collection = url.searchParams.get("collection");
  const id = url.searchParams.get("id");
  if (!validCollection(collection) || !id) return jsonError("A valid module and record ID are required.");

  try {
    const record = await getCrmRecord(collection, id);
    if (!record) return jsonError("Record not found.", 404);
    const updated = await saveCrmRecord(collection, { ...record, archived: true, archivedAt: Date.now() }, id);
    return Response.json({ record: updated }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Could not archive CRM record.", 502);
  }
}
