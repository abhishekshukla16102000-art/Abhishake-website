import { NextResponse } from "next/server";

export const runtime = "nodejs";

const CRM_ENQUIRY_ENDPOINT =
  "https://api-v2.appdeploy.ai/app/sps-nexus-tech-client-acquisition-crm-yrhrkt/api/public/enquiries";

function isValidEmail(value: string) {
  return value.length <= 254 &&
    /^[A-Z0-9.!#$%&'*+/=?^_\`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(value);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await request.json() as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid enquiry data." }, { status: 400 });
  }

  // Quietly accept automated honeypot submissions without storing them.
  if (typeof body.honeypot === "string" && body.honeypot.trim()) {
    return NextResponse.json({ accepted: true });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 140) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const company = typeof body.company === "string" ? body.company.trim().slice(0, 180) : "";

  if (!name || !isValidEmail(email) || !company) {
    return NextResponse.json(
      { error: "Please provide your name, a valid business email and company name." },
      { status: 400 },
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(CRM_ENQUIRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        email,
        company,
        companyWebsite: typeof body.companyWebsite === "string" ? body.companyWebsite.slice(0, 250) : "",
        country: typeof body.country === "string" ? body.country.slice(0, 100) : "",
        role: typeof body.role === "string" ? body.role.slice(0, 120) : "",
        service: typeof body.service === "string" ? body.service.slice(0, 180) : "",
        volume: typeof body.volume === "string" ? body.volume.slice(0, 160) : "",
        coverage: typeof body.coverage === "string" ? body.coverage.slice(0, 160) : "",
        details: typeof body.details === "string" ? body.details.slice(0, 3000) : "",
        startDate: typeof body.startDate === "string" ? body.startDate.slice(0, 100) : "",
        website: "",
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    const result = await response.json().catch(() => ({})) as { accepted?: boolean; error?: string };

    if (!response.ok || result.accepted !== true) {
      console.error("SPS CRM enquiry intake rejected", response.status, result.error || "unknown error");
      return NextResponse.json(
        { error: "We couldn't save your enquiry right now. Please try again or email sales@iabhishekshukla.com." },
        { status: 502 },
      );
    }

    return NextResponse.json({ accepted: true });
  } catch (error) {
    console.error("SPS CRM enquiry intake failed", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We couldn't reach the enquiry system. Please try again or email sales@iabhishekshukla.com." },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
