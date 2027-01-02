import { isOutreachAdmin } from "@/lib/outreachServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers: noStore });
}

export async function POST(request: Request) {
  if (!isOutreachAdmin(request)) return fail("Unauthorised.", 401);
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return fail("OpenAI is not connected yet. Add OPENAI_API_KEY to the hosting environment.", 503);

  try {
    const payload = await request.json() as {
      company?: unknown;
      contactName?: unknown;
      role?: unknown;
      website?: unknown;
      context?: unknown;
      touch?: unknown;
    };
    const company = typeof payload.company === "string" ? payload.company.trim().slice(0, 160) : "";
    const contactName = typeof payload.contactName === "string" ? payload.contactName.trim().slice(0, 120) : "";
    const role = typeof payload.role === "string" ? payload.role.trim().slice(0, 120) : "";
    const website = typeof payload.website === "string" ? payload.website.trim().slice(0, 250) : "";
    const context = typeof payload.context === "string" ? payload.context.trim().slice(0, 3000) : "";
    const touch = payload.touch === "follow_up" ? "follow_up" : "first_touch";
    if (!company) return fail("Select a company before generating an email.");

    const instructions = [
      "You write concise, credible B2B emails for SPS NEXUS TECH PRIVATE LIMITED, an India-based provider of human-led customer support outsourcing.",
      "The target is a direct end-client in the United States or United Kingdom, never a BPO broker, staffing agency, outsourcing reseller or competitor.",
      "Offer conventional human-led customer support and contact-centre services only. Never mention AI, chatbots, bots or blended AI-human delivery.",
      "Never invent company facts, customer relationships, headcount, certifications, delivery capacity, prices, service levels, results or a recipient's business needs.",
      "Use only the verified context supplied by the operator. If context is missing, keep the message general and ask to be routed to the person responsible for customer operations or vendor partnerships.",
      "Do not use aggressive sales language. Keep the email respectful and under 130 words.",
      "Return exactly two labelled sections: Subject: followed by one line, then Body: followed by the email body. Do not use markdown fences.",
    ].join("\n");

    const input = [
      `Email type: ${touch === "follow_up" ? "Polite follow-up to an earlier introduction" : "First introduction"}`,
      `Company: ${company}`,
      `Contact: ${contactName || "Not provided"}`,
      `Role: ${role || "Not provided"}`,
      `Website: ${website || "Not provided"}`,
      `Verified public context: ${context || "No verified company-specific context supplied. Do not make company-specific claims."}`,
      "",
      "Sender details:",
      "Abhishek Shukla, Founder, Director & CEO",
      "SPS NEXUS TECH PRIVATE LIMITED",
      "https://www.iabhishekshukla.com/customer-support-outsourcing",
      "sales@iabhishekshukla.com",
      "",
      "End the email with this exact opt-out line:",
      "If this message is not relevant, reply unsubscribe and I will remove this address from future business outreach.",
    ].join("\n");

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6-luna",
        instructions,
        input,
        max_output_tokens: 500,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
    const result = await response.json().catch(() => ({})) as {
      error?: { message?: string };
      output_text?: string;
      output?: Array<{ content?: Array<{ type?: string; text?: string }> }>;
    };
    const text = result.output_text || (result.output ?? [])
      .flatMap((item) => item.content ?? [])
      .filter((item) => item.type === "output_text" && typeof item.text === "string")
      .map((item) => item.text)
      .join("\n")
      .trim();
    if (!response.ok || !text) {
      return fail(result.error?.message || "OpenAI did not return an email draft.", 502);
    }

    const subjectMatch = text.match(/^Subject:\s*(.+)$/im);
    const bodyMatch = text.match(/^Body:\s*([\s\S]*)$/im);
    const subject = (subjectMatch?.[1] || `Customer support partnership | ${company}`).trim().slice(0, 180);
    let body = (bodyMatch?.[1] || text).trim();
    body = body.replace(/^Subject:.*\n?/im, "").replace(/^Body:\s*/im, "").trim();
    if (!/unsubscribe|opt[- ]?out|remove this address/i.test(body)) {
      body += "\n\nIf this message is not relevant, reply unsubscribe and I will remove this address from future business outreach.";
    }
    return Response.json({ subject, body }, { headers: noStore });
  } catch (cause) {
    return fail(cause instanceof Error ? cause.message : "Email draft generation failed.", 502);
  }
}
