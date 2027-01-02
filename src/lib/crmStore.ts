import { createSign, randomUUID } from "node:crypto";
import {
  decryptSession,
  encryptSession,
  type OutreachSession,
} from "@/lib/outreachServer";

type ServiceAccount = {
  project_id: string;
  client_email: string;
  private_key: string;
};

type FirestoreDocument = {
  name: string;
  fields?: Record<string, unknown>;
};

let tokenCache: { token: string; expiresAt: number } | null = null;

function base64Url(value: string) {
  return Buffer.from(value).toString("base64url");
}

function getServiceAccount(): ServiceAccount {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    throw new Error("CRM database is not configured. Add FIREBASE_SERVICE_ACCOUNT_JSON to the server environment.");
  }
  let account: Partial<ServiceAccount>;
  try {
    account = JSON.parse(raw) as Partial<ServiceAccount>;
  } catch {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON must be valid JSON.");
  }
  if (!account.project_id || !account.client_email || !account.private_key) {
    throw new Error("The Firebase service account is missing project_id, client_email or private_key.");
  }
  return account as ServiceAccount;
}

async function getFirestoreAccessToken(account: ServiceAccount) {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) {
    return tokenCache.token;
  }

  const issuedAt = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64Url(JSON.stringify({
    iss: account.client_email,
    scope: "https://www.googleapis.com/auth/datastore",
    aud: "https://oauth2.googleapis.com/token",
    iat: issuedAt,
    exp: issuedAt + 3600,
  }));
  const unsigned = `${header}.${claims}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = signer.sign(account.private_key.replace(/\\n/g, "\n")).toString("base64url");
  const assertion = `${unsigned}.${signature}`;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });
  const payload = await response.json().catch(() => ({})) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!response.ok || !payload.access_token) {
    throw new Error("Firebase could not issue a database access token. Check the service account permissions.");
  }
  tokenCache = {
    token: payload.access_token,
    expiresAt: Date.now() + Math.max(60, Number(payload.expires_in ?? 3600)) * 1000,
  };
  return payload.access_token;
}

function firestoreRoot(account: ServiceAccount) {
  const projectId = process.env.FIREBASE_PROJECT_ID || account.project_id;
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents`;
}

function encodeValue(value: unknown): Record<string, unknown> {
  if (value === null || value === undefined) return { nullValue: null };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(encodeValue) } };
  }
  if (typeof value === "object") {
    return { mapValue: { fields: encodeFields(value as Record<string, unknown>) } };
  }
  return { stringValue: String(value) };
}

function encodeFields(value: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key, item]) => key && !key.startsWith("__") && item !== undefined)
      .map(([key, item]) => [key, encodeValue(item)]),
  );
}

function decodeValue(value: unknown): unknown {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  if ("stringValue" in item) return item.stringValue;
  if ("integerValue" in item) return Number(item.integerValue);
  if ("doubleValue" in item) return Number(item.doubleValue);
  if ("booleanValue" in item) return item.booleanValue;
  if ("nullValue" in item) return null;
  if ("timestampValue" in item) return item.timestampValue;
  if ("arrayValue" in item) {
    const array = item.arrayValue as { values?: unknown[] } | undefined;
    return (array?.values ?? []).map(decodeValue);
  }
  if ("mapValue" in item) {
    const map = item.mapValue as { fields?: Record<string, unknown> } | undefined;
    return decodeFields(map?.fields ?? {});
  }
  return null;
}

function decodeFields(fields: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decodeValue(value)]));
}

async function firestoreRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const account = getServiceAccount();
  const token = await getFirestoreAccessToken(account);
  const response = await fetch(`${firestoreRoot(account)}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
    cache: "no-store",
  });
  const payload = await response.json().catch(() => ({})) as T & { error?: { message?: string } };
  if (!response.ok) {
    if (response.status === 404) throw Object.assign(new Error("NOT_FOUND"), { status: 404 });
    throw new Error(payload.error?.message || `Firebase database request failed (${response.status}).`);
  }
  return payload;
}

const allowedCollections = new Set([
  "accounts",
  "leads",
  "contacts",
  "deals",
  "activities",
  "followups",
  "suppressions",
  "private_settings",
]);

function safeCollection(collection: string) {
  if (!allowedCollections.has(collection)) throw new Error("Unsupported CRM collection.");
  return collection;
}

export type CrmRecord = Record<string, unknown> & { id: string };

export async function listCrmRecords(collection: string, limit = 500): Promise<CrmRecord[]> {
  safeCollection(collection);
  const account = getServiceAccount();
  const token = await getFirestoreAccessToken(account);
  const result: CrmRecord[] = [];
  let pageToken = "";

  do {
    const query = new URLSearchParams({ pageSize: String(Math.max(1, Math.min(limit - result.length, 500))) });
    if (pageToken) query.set("pageToken", pageToken);
    const response = await fetch(`${firestoreRoot(account)}/${encodeURIComponent(collection)}?${query.toString()}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      cache: "no-store",
    });
    const payload = await response.json().catch(() => ({})) as {
      documents?: FirestoreDocument[];
      nextPageToken?: string;
      error?: { message?: string };
    };
    if (!response.ok) throw new Error(payload.error?.message || `Could not list ${collection} (${response.status}).`);
    for (const document of payload.documents ?? []) {
      const id = document.name.split("/").pop() ?? "";
      result.push({ id, ...decodeFields(document.fields ?? {}) });
    }
    pageToken = payload.nextPageToken ?? "";
  } while (pageToken && result.length < limit);

  return result;
}

export async function getCrmRecord(collection: string, id: string): Promise<CrmRecord | null> {
  safeCollection(collection);
  if (!id || id.includes("/")) throw new Error("Invalid record ID.");
  try {
    const document = await firestoreRequest<FirestoreDocument>(
      `/${encodeURIComponent(collection)}/${encodeURIComponent(id)}`,
    );
    return { id, ...decodeFields(document.fields ?? {}) };
  } catch (error) {
    if ((error as { status?: number }).status === 404) return null;
    throw error;
  }
}

export async function saveCrmRecord(
  collection: string,
  data: Record<string, unknown>,
  id: string = randomUUID(),
): Promise<CrmRecord> {
  safeCollection(collection);
  if (!id || id.includes("/")) throw new Error("Invalid record ID.");
  const clean = { ...data, id, updatedAt: Date.now() };
  await firestoreRequest<FirestoreDocument>(
    `/${encodeURIComponent(collection)}/${encodeURIComponent(id)}`,
    { method: "PATCH", body: JSON.stringify({ fields: encodeFields(clean) }) },
  );
  return clean as CrmRecord;
}

export async function deleteCrmRecord(collection: string, id: string) {
  safeCollection(collection);
  if (!id || id.includes("/")) throw new Error("Invalid record ID.");
  await firestoreRequest(
    `/${encodeURIComponent(collection)}/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
}

export async function saveZohoServerSession(session: OutreachSession) {
  return saveCrmRecord("private_settings", {
    encryptedSession: encryptSession(session),
    updatedAt: Date.now(),
  }, "zoho_mail");
}

export async function getZohoServerSession(): Promise<OutreachSession | null> {
  const record = await getCrmRecord("private_settings", "zoho_mail");
  return decryptSession(typeof record?.encryptedSession === "string" ? record.encryptedSession : null);
}

export async function saveOutreachRuntimeState(lastExternalSendAt: number) {
  return saveCrmRecord("private_settings", { lastExternalSendAt }, "outreach_limits");
}

export async function getOutreachRuntimeState() {
  return getCrmRecord("private_settings", "outreach_limits");
}

export function isCrmDatabaseConfigured() {
  return Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
}
