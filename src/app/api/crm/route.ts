import {
  CRM_TYPES,
  createCrmRecord,
  deleteCrmRecord,
  listCrmRecords,
  updateCrmRecord,
  type CrmType,
} from "@/lib/crmStore";
import { isOutreachAdmin } from "@/lib/outreachServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

function error(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers: noStore });
}

function validType(value: unknown): value is CrmType {
  return typeof value === "string" && CRM_TYPES.includes(value as CrmType);
}

function validEmail(value: unknown) {
  return typeof value === "string" &&
    value.length <= 254 &&
    /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(value);
}

export async function GET(request: Request) {
  if (!isOutreachAdmin(request)) return error("Unauthorised.", 401);
  try {
    const [companies, contacts, deals, tasks, activities] = await Promise.all(
      CRM_TYPES.map((type) => listCrmRecords(type)),
    );
    return Response.json(
      { companies, contacts, deals, tasks, activities },
      { headers: noStore },
    );
  } catch (cause) {
    return error(cause instanceof Error ? cause.message : "CRM records could not be loaded.", 503);
  }
}

export async function POST(request: Request) {
  if (!isOutreachAdmin(request)) return error("Unauthorised.", 401);
  try {
    const payload = await request.json() as {
      type?: unknown;
      record?: unknown;
    };
    if (!validType(payload.type)) return error("Choose a valid CRM record type.");
    if (!payload.record || typeof payload.record !== "object" || Array.isArray(payload.record)) {
      return error("A record is required.");
    }
    const record = payload.record as Record<string, unknown>;
    const name = typeof record.name === "string" ? record.name.trim() : "";
    if (payload.type === "companies" && !name) return error("Company name is required.");
    if (payload.type === "contacts" && !name) return error("Contact name is required.");
    if (payload.type === "deals" && (!name || typeof record.companyId !== "string")) {
      return error("Deal name and linked company are required.");
    }
    if (record.email && !validEmail(record.email)) return error("Enter a valid email address.");
    if (typeof record.name === "string") record.name = name.slice(0, 160);
    if (typeof record.email === "string") record.email = record.email.trim().toLowerCase();
    const created = await createCrmRecord(payload.type, record);
    return Response.json({ record: created }, { status: 201, headers: noStore });
  } catch (cause) {
    return error(cause instanceof Error ? cause.message : "CRM record could not be created.", 503);
  }
}

export async function PATCH(request: Request) {
  if (!isOutreachAdmin(request)) return error("Unauthorised.", 401);
  try {
    const payload = await request.json() as {
      type?: unknown;
      id?: unknown;
      changes?: unknown;
    };
    if (!validType(payload.type)) return error("Choose a valid CRM record type.");
    if (typeof payload.id !== "string" || !/^[a-zA-Z0-9_-]{8,80}$/.test(payload.id)) {
      return error("A valid record ID is required.");
    }
    if (!payload.changes || typeof payload.changes !== "object" || Array.isArray(payload.changes)) {
      return error("Changes are required.");
    }
    const changes = payload.changes as Record<string, unknown>;
    if (Object.keys(changes).some((key) => ["id", "createdAt", "updatedAt"].includes(key))) {
      return error("System-managed fields cannot be changed.");
    }
    if ("email" in changes && changes.email && !validEmail(changes.email)) {
      return error("Enter a valid email address.");
    }
    const updated = await updateCrmRecord(payload.type, payload.id, changes);
    return Response.json({ record: updated }, { headers: noStore });
  } catch (cause) {
    return error(cause instanceof Error ? cause.message : "CRM record could not be updated.", 503);
  }
}

export async function DELETE(request: Request) {
  if (!isOutreachAdmin(request)) return error("Unauthorised.", 401);
  try {
    const payload = await request.json() as { type?: unknown; id?: unknown };
    if (!validType(payload.type)) return error("Choose a valid CRM record type.");
    if (typeof payload.id !== "string" || !/^[a-zA-Z0-9_-]{8,80}$/.test(payload.id)) {
      return error("A valid record ID is required.");
    }
    await deleteCrmRecord(payload.type, payload.id);
    return Response.json({ deleted: true }, { headers: noStore });
  } catch (cause) {
    return error(cause instanceof Error ? cause.message : "CRM record could not be deleted.", 503);
  }
}
