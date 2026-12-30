import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Enquiry = {
  name: string;
  email: string;
  company: string;
  website: string;
  market: string;
  timeZone: string;
  teamSize: string;
  startWindow: string;
  service: string;
  details: string;
};

const allowedMarkets = new Set(["United States", "United Kingdom", "Canada"]);
const allowedServices = new Set([
  "Inbound call handling",
  "Outbound calling",
  "Customer email / query support",
  "E-commerce and order support",
  "Back-office operations",
  "Multiple services",
  "Not sure yet / need guidance",
]);

// Lightweight per-instance abuse control. For high-volume public campaigns, add a
// persistent rate limiter or CAPTCHA provider rather than relying on memory alone.
const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validEmail(value: string) {
  return value.length <= 254 &&
    /^[A-Z0-9.!#$%&'*+/=?^`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(value);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

function originIsSameSite(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    const url = new URL(origin);
    return url.protocol === "https:" && url.host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (recentSubmissions.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    recentSubmissions.set(key, recent);
    return true;
  }
  recent.push(now);
  recentSubmissions.set(key, recent);
  if (recentSubmissions.size > 2000) {
    for (const [entry, times] of recentSubmissions) {
      if (!times.length || now - times[times.length - 1] > WINDOW_MS) recentSubmissions.delete(entry);
    }
  }
  return false;
}

function getTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 465);
  if (!host || !user || !pass || !Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.toLowerCase() === "true"
    : port === 465;
  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

export async function POST(request: Request) {
  if (!originIsSameSite(request)) return json({ error: "This form can only be submitted from the SPS Nexus Tech website." }, 403);

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16000) return json({ error: "The enquiry is too large. Please shorten the project description." }, 413);

  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return json({ error: "Please check the form and try again." }, 400);
  }

  // Quiet honeypot: normal visitors never see or complete this field.
  if (clean(payload.companyFax, 120)) return json({ ok: true });

  const enquiry: Enquiry = {
    name: clean(payload.name, 120),
    email: clean(payload.email, 254).toLowerCase(),
    company: clean(payload.company, 160),
    website: clean(payload.website, 240),
    market: clean(payload.market, 80),
    timeZone: clean(payload.timeZone, 100),
    teamSize: clean(payload.teamSize, 80),
    startWindow: clean(payload.startWindow, 80),
    service: clean(payload.service, 100),
    details: clean(payload.details, 3000),
  };

  if (!enquiry.name || !enquiry.company || !enquiry.details || !enquiry.service || !enquiry.market || payload.consent !== true || !validEmail(enquiry.email)) {
    return json({ error: "Please complete the required fields with a valid business email." }, 400);
  }
  if (enquiry.market && !allowedMarkets.has(enquiry.market)) {
    return json({ error: "Please choose a valid primary market." }, 400);
  }
  if (!allowedServices.has(enquiry.service)) {
    return json({ error: "Please choose a valid service area." }, 400);
  }
  if (enquiry.website) {
    try {
      const website = new URL(enquiry.website);
      if (!["http:", "https:"].includes(website.protocol)) throw new Error("Invalid protocol");
    } catch {
      return json({ error: "Please enter a valid company website URL, including https://." }, 400);
    }
  }

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(forwarded)) {
    return json({ error: "Too many enquiries were submitted from this connection. Please try again later or email us directly." }, 429);
  }

  const transport = getTransport();
  if (!transport) {
    return json({ error: "The enquiry service is being configured. Please email abhishek@iabhishekshukla.com directly for now." }, 503);
  }

  const recipient = process.env.LEADS_TO || "abhishek@iabhishekshukla.com";
  const sender = process.env.SMTP_FROM || process.env.SMTP_USER;
  const submittedAt = new Date().toISOString();
  const rows: Array<[string, string]> = [
    ["Name", enquiry.name],
    ["Business email", enquiry.email],
    ["Company", enquiry.company],
    ["Company website", enquiry.website || "Not supplied"],
    ["Primary market", enquiry.market || "Not specified"],
    ["Coverage time zone", enquiry.timeZone || "Not specified"],
    ["Approximate team size", enquiry.teamSize || "Not specified"],
    ["Preferred start window", enquiry.startWindow || "Not specified"],
    ["Service", enquiry.service],
    ["Submitted at (UTC)", submittedAt],
  ];

  const textBody = [
    "New customer support outsourcing enquiry — SPS Nexus Tech",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Project details:",
    enquiry.details,
    "",
    "Reply directly to this email to respond to the prospect.",
  ].join("\n");

  const htmlRows = rows.map(([label, value]) =>
    `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#475569;font-size:13px">${escapeHtml(label)}</th><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#0f172a;font-size:13px">${escapeHtml(value)}</td></tr>`,
  ).join("");

  try {
    await transport.sendMail({
      from: sender,
      to: recipient,
      replyTo: { name: enquiry.name, address: enquiry.email },
      subject: `Website enquiry: ${enquiry.company} — ${enquiry.service}`,
      text: textBody,
      html: `<div style="font-family:Arial,sans-serif;color:#0f172a;max-width:680px;margin:auto"><div style="background:#09213e;padding:22px 26px;border-radius:14px 14px 0 0;color:white"><p style="margin:0 0 7px;color:#b7e66a;font-size:11px;letter-spacing:2px;text-transform:uppercase">SPS Nexus Tech</p><h1 style="margin:0;font-size:22px">New project enquiry</h1></div><div style="padding:22px 26px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 14px 14px"><table style="width:100%;border-collapse:collapse">${htmlRows}</table><h2 style="font-size:16px;margin:24px 0 8px">Project details</h2><p style="white-space:pre-wrap;line-height:1.65;font-size:14px;color:#334155">${escapeHtml(enquiry.details)}</p><p style="margin-top:24px;font-size:12px;color:#64748b">This message was submitted through the SPS Nexus Tech website enquiry form.</p></div></div>`,
    });
    return json({ ok: true, message: "Thank you. Your enquiry has been sent to the SPS Nexus Tech team." });
  } catch {
    return json({ error: "We couldn't send your enquiry just now. Please email abhishek@iabhishekshukla.com directly and we'll be happy to help." }, 502);
  } finally {
    transport.close();
  }
}
