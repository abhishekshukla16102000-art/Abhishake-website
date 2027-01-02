import {
  getCrmRecord,
  getOutreachRuntimeState,
  getZohoServerSession,
  isCrmDatabaseConfigured,
  listCrmRecords,
  saveCrmRecord,
  saveOutreachRuntimeState,
} from "@/lib/crmStore";
import {
  OUTREACH_DAILY_LIMIT,
  OUTREACH_FROM_ADDRESS,
  OUTREACH_SEND_COOLDOWN_MS,
  extractEmailAddresses,
  getRecentSentSummary,
  refreshZohoAccessToken,
  sendZohoMessage,
  zohoApi,
} from "@/lib/outreachServer";
import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorised(request: Request) {
  const expected = process.env.CRM_CRON_SECRET ?? "";
  const supplied = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  if (expected.length < 32 || supplied.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(supplied));
}

function jsonError(message: string, status = 400) {
  return Response.json({ error: message }, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

async function recentInboxSenders(accessToken: string, accountId: string) {
  const folderResponse = await zohoApi<Array<Record<string, unknown>>>(
    accessToken,
    `/api/accounts/${encodeURIComponent(accountId)}/folders`,
  );
  const folders = Array.isArray(folderResponse.data) ? folderResponse.data : [];
  const inbox = folders.find((folder) => {
    const name = String(folder.folderName ?? "").toLowerCase();
    const type = String(folder.folderType ?? "").toLowerCase();
    return name === "inbox" || type === "inbox";
  });
  if (!inbox || typeof inbox.folderId !== "string") {
    throw new Error("Zoho Inbox could not be located. Automatic reply detection is unavailable.");
  }

  const senders = new Set<string>();
  const params = new URLSearchParams({
    folderId: inbox.folderId,
    start: "1",
    limit: "200",
    sortBy: "date",
    sortorder: "false",
  });
  const page = await zohoApi<Array<Record<string, unknown>>>(
    accessToken,
    `/api/accounts/${encodeURIComponent(accountId)}/messages/view?${params.toString()}`,
  );
  for (const message of Array.isArray(page.data) ? page.data : []) {
    const sentAt = Number(message.receivedTime ?? message.sentDateInGMT ?? 0);
    if (sentAt && Date.now() - sentAt > 45 * 24 * 60 * 60 * 1000) continue;
    for (const email of extractEmailAddresses(message.fromAddress ?? message.summary)) {
      senders.add(email.toLowerCase());
    }
  }
  return senders;
}

async function stopLeadSequence(leadId: string, reason: string) {
  const lead = await getCrmRecord("leads", leadId);
  if (lead) {
    await saveCrmRecord("leads", {
      ...lead,
      status: "replied",
      sequenceApproved: false,
      sequenceStatus: "stopped",
      repliedAt: Date.now(),
      replyDetection: reason,
    }, leadId);
  }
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

export async function POST(request: Request) {
  if (!authorised(request)) return jsonError("Unauthorised automation request.", 401);
  return jsonError("Automated follow-up delivery is disabled pending verified reply, bounce, opt-out, idempotency and send-lock safeguards.", 503);

  /* Disabled safety gate: do not enable until the worker can atomically claim
     a follow-up and verify reply/bounce/opt-out status immediately before send. */
  /*
  if (!isCrmDatabaseConfigured()) return jsonError("CRM database is not configured.", 503);
  try {
    const automationSettings = await getCrmRecord("private_settings", "crm_automation");
    if (automationSettings?.paused !== false) {
      return Response.json({ processed: 0, message: "Automatic follow-ups are globally paused." }, { headers: { "Cache-Control": "private, no-store" } });
    }

    const session = await getZohoServerSession();
    if (!session) return jsonError("Zoho Mail is not connected for scheduled sending. Reconnect the mailbox from the CRM.", 409);

    const accessToken = await refreshZohoAccessToken(session.refreshToken);
    const [leads, followups, suppressions, sentSummary, inboxSenders, runtimeState] = await Promise.all([
      listCrmRecords("leads", 1000),
      listCrmRecords("followups", 1000),
      listCrmRecords("suppressions", 1000),
      getRecentSentSummary(accessToken, session.accountId),
      recentInboxSenders(accessToken, session.accountId),
      getOutreachRuntimeState(),
    ]);

    let repliesStopped = 0;
    const repliedIds = new Set<string>();
    for (const lead of leads) {
      const email = String(lead.email ?? "").toLowerCase();
      if (email && inboxSenders.has(email) && lead.sequenceStatus === "active") {
        await stopLeadSequence(lead.id, "Reply detected in Zoho Inbox");
        repliedIds.add(lead.id);
        repliesStopped += 1;
      }
    }

    const suppressed = new Set(suppressions.map((item) => String(item.email ?? "").toLowerCase()));
    const due = followups
      .filter((item) => item.status === "queued" && Number(item.dueAt ?? 0) <= Date.now() && !repliedIds.has(String(item.leadId ?? "")))
      .sort((a, b) => Number(a.dueAt ?? 0) - Number(b.dueAt ?? 0));

    if (repliesStopped && !due.length) {
      return Response.json({ processed: 0, repliesStopped, message: "Replies detected; queued follow-ups were stopped." }, { headers: { "Cache-Control": "private, no-store" } });
    }
    if (!due.length) {
      return Response.json({ processed: 0, repliesStopped, message: "No follow-ups are due." }, { headers: { "Cache-Control": "private, no-store" } });
    }

    const sentToday = sentSummary.sentToday;
    if (sentToday >= OUTREACH_DAILY_LIMIT) {
      return Response.json({ processed: 0, repliesStopped, message: "Daily external email limit reached." }, { status: 429, headers: { "Cache-Control": "private, no-store" } });
    }

    const lastExternalSendAt = Number(runtimeState?.lastExternalSendAt ?? 0);
    const remainingMs = lastExternalSendAt ? OUTREACH_SEND_COOLDOWN_MS - (Date.now() - lastExternalSendAt) : 0;
    if (remainingMs > 0) {
      return Response.json({ processed: 0, repliesStopped, retryAfterSeconds: Math.ceil(remainingMs / 1000), message: "Send cooldown is still active." }, { status: 429, headers: { "Cache-Control": "private, no-store" } });
    }

    for (const followup of due) {
      const recipient = String(followup.recipient ?? "").trim().toLowerCase();
      if (!recipient || suppressed.has(recipient)) {
        await saveCrmRecord("followups", {
          ...followup,
          status: "cancelled",
          cancelReason: "Recipient is on the suppression list",
          cancelledAt: Date.now(),
        }, followup.id);
        continue;
      }

      const lead = leads.find((item) => item.id === followup.leadId) ?? await getCrmRecord("leads", String(followup.leadId ?? ""));
      if (!lead || lead.doNotContact === true || lead.sequenceApproved !== true || lead.sequenceStatus !== "active") {
        await saveCrmRecord("followups", {
          ...followup,
          status: "cancelled",
          cancelReason: "Lead is no longer eligible for follow-up",
          cancelledAt: Date.now(),
        }, followup.id);
        continue;
      }

      const latestSettings = await getCrmRecord("private_settings", "crm_automation");
      if (latestSettings?.paused !== false) {
        return Response.json({ processed: 0, repliesStopped, message: "Automatic follow-ups were paused before delivery." }, { headers: { "Cache-Control": "private, no-store" } });
      }

      await saveCrmRecord("followups", {
        ...followup,
        status: "sending",
        attemptedAt: Date.now(),
      }, followup.id);
      let result: Record<string, unknown>;
      try {
        result = await sendZohoMessage({
          accessToken,
          accountId: session.accountId,
          fromAddress: OUTREACH_FROM_ADDRESS,
          toAddress: recipient,
          subject: String(followup.subject ?? "Following up | SPS Nexus Tech"),
          content: String(followup.body ?? ""),
        });
      } catch (error) {
        await saveCrmRecord("followups", {
          ...followup,
          status: "failed",
          failedAt: Date.now(),
          failureReason: error instanceof Error ? error.message.slice(0, 300) : "Zoho send failed",
        }, followup.id);
        throw error;
      }
      const now = Date.now();
      await saveCrmRecord("followups", {
        ...followup,
        status: "sent",
        sentAt: now,
        zohoMessageId: typeof result.messageId === "string" ? result.messageId : "",
      }, followup.id);
      await saveCrmRecord("activities", {
        type: "email",
        direction: "outbound",
        leadId: String(lead.id),
        accountId: String(lead.accountId ?? ""),
        recipient,
        subject: String(followup.subject ?? ""),
        body: String(followup.body ?? ""),
        occurredAt: now,
        result: "automatic-follow-up-sent",
        followUpStep: Number(followup.step ?? 0),
      });
      const step = Number(followup.step ?? 0);
      const next = followups.some((item) => item.leadId === lead.id && item.status === "queued" && Number(item.step ?? 0) > step);
      await saveCrmRecord("leads", {
        ...lead,
        lastContactedAt: now,
        followUpStep: step,
        sequenceStatus: next ? "active" : "completed",
      }, lead.id);
      await saveOutreachRuntimeState(now);

      return Response.json({
        processed: 1,
        repliesStopped,
        recipient,
        followUpStep: step,
        message: "One approved follow-up was sent through the connected Zoho Mail account.",
      }, { headers: { "Cache-Control": "private, no-store" } });
    }

    return Response.json({ processed: 0, repliesStopped, message: "No eligible follow-up remained after safety checks." }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Scheduled follow-up failed.", 502);
  }
  */
}
