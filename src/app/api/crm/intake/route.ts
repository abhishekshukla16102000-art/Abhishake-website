import { createHash } from "node:crypto";
import {
  getCrmRecord,
  isCrmDatabaseConfigured,
  listCrmRecords,
  saveCrmRecord,
} from "@/lib/crmStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function validEmail(value: string) {
  return value.length <= 254 &&
    /^[A-Z0-9.!#$%&'*+/=?^`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(value);
}

function textField(input: Record<string, unknown>, name: string, max: number) {
  return typeof input[name] === "string" ? String(input[name]).trim().slice(0, max) : "";
}

function jsonError(message: string, status = 400) {
  return Response.json({ error: message }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function checkAndIncrementRateLimit(request: Request) {
  const ip = request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const salt = process.env.CRM_CRON_SECRET || process.env.OUTREACH_SESSION_SECRET;
  if (!salt || salt.length < 32) throw new Error("CRM intake protection is not configured.");
  const digest = createHash("sha256").update(`${ip}:${salt}`).digest("hex").slice(0, 40);
  const id = `intake_${digest}`;
  const now = Date.now();
  const existing = await getCrmRecord("private_settings", id);
  const windowStart = Number(existing?.windowStart ?? 0);
  const stillInWindow = windowStart > 0 && now - windowStart < 60 * 60 * 1000;
  const count = stillInWindow ? Number(existing?.count ?? 0) : 0;
  if (count >= 5) return false;
  await saveCrmRecord("private_settings", {
    windowStart: stillInWindow ? windowStart : now,
    count: count + 1,
    updatedAt: now,
  }, id);
  return true;
}

export async function POST(request: Request) {
  if (!isCrmDatabaseConfigured()) return jsonError("The online enquiry service is temporarily unavailable. Please email sales@iabhishekshukla.com.", 503);

  let input: Record<string, unknown>;
  try {
    input = await request.json() as Record<string, unknown>;
  } catch {
    return jsonError("Please submit the enquiry form again.", 400);
  }

  // Honeypot field: likely automated submissions are silently accepted and discarded.
  if (textField(input, "websiteUrl", 200)) {
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }

  const name = textField(input, "name", 120);
  const email = textField(input, "email", 254).toLowerCase();
  const companyName = textField(input, "company", 160);
  const website = textField(input, "website", 300);
  const country = textField(input, "country", 120);
  const role = textField(input, "role", 120);
  const service = textField(input, "service", 180);
  const volume = textField(input, "volume", 200);
  const coverage = textField(input, "coverage", 200);
  const details = textField(input, "details", 3000);
  const startDate = textField(input, "startDate", 120);
  const consent = input.contactPermission === true;

  if (!name || !companyName || !email || !service || details.length < 20) {
    return jsonError("Complete the required fields and provide a little more detail about the project.");
  }
  if (!validEmail(email)) return jsonError("Enter a valid business email address.");
  if (!consent) return jsonError("Please confirm that SPS Nexus Tech may contact you about this enquiry.");

  if (website) {
    try {
      const parsed = new URL(website);
      if (!["http:", "https:"].includes(parsed.protocol)) return jsonError("Enter a valid company website URL.");
    } catch {
      return jsonError("Enter a valid company website URL.");
    }
  }

  try {
    const permitted = await checkAndIncrementRateLimit(request);
    if (!permitted) return jsonError("Too many submissions from this connection. Please try again later or email sales@iabhishekshukla.com.", 429);

    const now = Date.now();
    const accounts = await listCrmRecords("accounts", 1000);
    const existingAccount = accounts.find((item) =>
      String(item.name ?? "").trim().toLowerCase() === companyName.toLowerCase()
    );
    const account = existingAccount
      ? await saveCrmRecord("accounts", {
          ...existingAccount,
          website: website || existingAccount.website || "",
          country: country || existingAccount.country || "",
          source: existingAccount.source || "Website enquiry",
          lastInboundEnquiryAt: now,
        }, existingAccount.id)
      : await saveCrmRecord("accounts", {
          name: companyName,
          website,
          country,
          industry: "Website enquiry",
          source: "Website enquiry",
          createdAt: now,
          lastInboundEnquiryAt: now,
          notes: "",
          archived: false,
        });

    const leads = await listCrmRecords("leads", 1000);
    const existingLead = leads.find((item) =>
      String(item.email ?? "").toLowerCase() === email && item.archived !== true
    );
    const notes = [
      `Website enquiry: ${service}`,
      `Role: ${role || "Not provided"}`,
      `Expected volume: ${volume || "Not provided"}`,
      `Coverage: ${coverage || "Not provided"}`,
      `Target start: ${startDate || "Not provided"}`,
      "",
      details,
    ].join("\n");
    const lead = existingLead
      ? await saveCrmRecord("leads", {
          ...existingLead,
          accountId: account.id,
          companyName,
          contactName: name,
          title: role,
          email,
          country,
          website,
          industry: "Website enquiry",
          source: "Website enquiry",
          notes,
          lastInboundEnquiryAt: now,
          status: existingLead.doNotContact === true ? "do-not-contact" : "new-enquiry",
          sequenceApproved: false,
          sequenceStatus: "not-approved",
        }, existingLead.id)
      : await saveCrmRecord("leads", {
          accountId: account.id,
          companyName,
          contactName: name,
          title: role,
          email,
          country,
          website,
          industry: "Website enquiry",
          source: "Website enquiry",
          notes,
          status: "new-enquiry",
          sequenceApproved: false,
          sequenceStatus: "not-approved",
          doNotContact: false,
          marketingConsent: false,
          enquiryContactPermission: true,
          createdAt: now,
          archived: false,
        });

    const contacts = await listCrmRecords("contacts", 1000);
    const existingContact = contacts.find((item) =>
      item.accountId === account.id && String(item.email ?? "").toLowerCase() === email
    );
    const contactData = {
      accountId: account.id,
      accountName: companyName,
      name,
      title: role,
      email,
      country,
      source: "Website enquiry",
      lastInboundEnquiryAt: now,
    };
    if (existingContact) {
      await saveCrmRecord("contacts", { ...existingContact, ...contactData }, existingContact.id);
    } else {
      await saveCrmRecord("contacts", { ...contactData, createdAt: now });
    }

    await saveCrmRecord("activities", {
      type: "website-enquiry",
      direction: "inbound",
      leadId: lead.id,
      accountId: account.id,
      recipient: email,
      subject: `Website project enquiry — ${companyName}`,
      body: notes,
      occurredAt: now,
      result: "received",
    });

    return Response.json({ ok: true, leadId: lead.id }, {
      status: 201,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "The enquiry could not be saved. Please email sales@iabhishekshukla.com.", 502);
  }
}
