import { createSign, randomUUID } from "node:crypto";

export const CRM_TYPES = ["companies", "contacts", "deals", "tasks", "activities"] as const;
export type CrmType = (typeof CRM_TYPES)[number];
export type CrmRecord = Record<string, unknown> & {
  id: string;
  createdAt?: string;
  updatedAt?: string;
};

const COLLECTIONS: Record<CrmType, string> = {
  companies: "sps_crm_companies",
  contacts: "sps_crm_contacts",
  deals: "sps_crm_deals",
  tasks: "sps_crm_tasks",
  activities: "sps_crm_activities",
};

type ServiceAccount = { project_id?: string; client_email?: string; private_key?: string };
let tokenCache: { value: string; expiresAt: number } | undefined;

function base64url(value: string | Buffer) {
  return Buffer.from(value).toString("base64url");
}

function serviceAccount() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("CRM database is not configured. Add FIREBASE_SERVICE_ACCOUNT_JSON in the hosting environment.");
  let parsed: ServiceAccount;
  try {
    parsed = JSON.parse(raw) as ServiceAccount;
  } catch {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.");
  }
  if (!parsed.client_email || !parsed.private_key) {
    throw new Error("The Firebase service account is missing client_email or private_key.");
  }
  const projectId = process.env.FIREBASE_PROJECT_ID || parsed.project_id;
  if (!projectId) throw new Error("FIREBASE_PROJECT_ID is missing.");
  return {
    projectId,
    clientEmail: parsed.client_email,
    privateKey: parsed.private_key.replace(/\\n/g, "\n"),
  };
}

async function accessToken() {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) return tokenCache.value;
  const account = serviceAccount();
  const issuedAt = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(JSON.stringify({
    iss: account.clientEmail,
    scope: "https://www.googleapis.com/auth/datastore",
    aud: "https://oauth2.googleapis.com/token",
    iat: issuedAt,
    exp: issuedAt + 3600,
  }));
  const unsigned = header + "." + claims;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const assertion = unsigned + "." + signer.sign(account.privateKey).toString("base64url");
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });
  const payload = await response.json().catch(() => ({})) as { access_token?: string; expires_in?: number };
  if (!response.ok || !payload.access_token) {
    throw new Error("Google could not authorise the CRM database connection.");
  }
  tokenCache = {
    value: payload.access_token,
    expiresAt: Date.now() + Math.max(60, Number(payload.expires_in ?? 3600)) * 1000,
  };
  return payload.access_token;
}

function encodeValue(value: unknown): Record<string, unknown> {
  if (value === null || value === undefined) return { nullValue: null };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") return Number.isInteger(value)
    ? { integerValue: String(value) }
    : { doubleValue: value };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encodeValue) } };
  if (typeof value === "object") {
    return { mapValue: { fields: encodeFields(value as Record<string, unknown>) } };
  }
  return { stringValue: String(value) };
}

function encodeFields(record: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(record)
      .filter(([key, value]) => key && value !== undefined)
      .map(([key, value]) => [key, encodeValue(value)]),
  );
}

function decodeValue(value: Record<string, unknown>): unknown {
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("nullValue" in value) return null;
  if ("arrayValue" in value) {
    const array = value.arrayValue as { values?: Record<string, unknown>[] };
    return (array.values ?? []).map(decodeValue);
  }
  if ("mapValue" in value) {
    const map = value.mapValue as { fields?: Record<string, Record<string, unknown>> };
    return decodeFields(map.fields ?? {});
  }
  return null;
}

function decodeFields(fields: Record<string, Record<string, unknown>>) {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decodeValue(value)]));
}

function baseUrl(projectId: string, path = "") {
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents${path}`;
}

async function firestoreRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const account = serviceAccount();
  const token = await accessToken();
  const response = await fetch(baseUrl(account.projectId, path), {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    const details = await response.json().catch(() => ({})) as { error?: { message?: string } };
    const description = details.error?.message?.slice(0, 180);
    throw new Error(description
      ? `CRM database request failed: ${description}`
      : `CRM database request failed (${response.status}).`);
  }
  if (response.status === 204) return {} as T;
  return await response.json() as T;
}

function collectionPath(type: CrmType) {
  return `/${COLLECTIONS[type]}`;
}

function docPath(type: CrmType, id: string) {
  return `${collectionPath(type)}/${encodeURIComponent(id)}`;
}

function decodeDocument(document: {
  name?: string;
  fields?: Record<string, Record<string, unknown>>;
}): CrmRecord {
  const name = document.name ?? "";
  const id = name.slice(name.lastIndexOf("/") + 1);
  return { ...decodeFields(document.fields ?? {}), id } as CrmRecord;
}

export async function listCrmRecords(type: CrmType): Promise<CrmRecord[]> {
  const records: CrmRecord[] = [];
  let pageToken = "";
  do {
    const params = new URLSearchParams({ pageSize: "250" });
    if (pageToken) params.set("pageToken", pageToken);
    const page = await firestoreRequest<{
      documents?: Array<{ name?: string; fields?: Record<string, Record<string, unknown>> }>;
      nextPageToken?: string;
    }>(`${collectionPath(type)}?${params.toString()}`);
    records.push(...(page.documents ?? []).map(decodeDocument));
    pageToken = page.nextPageToken ?? "";
  } while (pageToken && records.length < 2500);
  return records;
}

export async function getCrmRecord(type: CrmType, id: string): Promise<CrmRecord | null> {
  try {
    const document = await firestoreRequest<{
      name?: string;
      fields?: Record<string, Record<string, unknown>>;
    }>(docPath(type, id));
    return decodeDocument(document);
  } catch (cause) {
    if (cause instanceof Error && (cause.message.includes("NOT_FOUND") || cause.message.includes("(404)"))) return null;
    throw cause;
  }
}

export async function createCrmRecord(type: CrmType, input: Record<string, unknown>): Promise<CrmRecord> {
  const now = new Date().toISOString();
  const id = typeof input.id === "string" && /^[a-zA-Z0-9_-]{8,80}$/.test(input.id)
    ? input.id
    : randomUUID();
  const record = {
    ...input,
    id,
    createdAt: typeof input.createdAt === "string" ? input.createdAt : now,
    updatedAt: now,
  };
  await firestoreRequest(
    `${collectionPath(type)}?documentId=${encodeURIComponent(id)}`,
    { method: "POST", body: JSON.stringify({ fields: encodeFields(record) }) },
  );
  return record as CrmRecord;
}

export async function updateCrmRecord(type: CrmType, id: string, changes: Record<string, unknown>): Promise<CrmRecord> {
  const current = await getCrmRecord(type, id);
  if (!current) throw new Error("CRM record was not found.");
  const record = {
    ...current,
    ...changes,
    id,
    createdAt: current.createdAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await firestoreRequest(docPath(type, id), {
    method: "PATCH",
    body: JSON.stringify({ fields: encodeFields(record) }),
  });
  return record;
}

export async function deleteCrmRecord(type: CrmType, id: string) {
  await firestoreRequest(docPath(type, id), { method: "DELETE" });
}
