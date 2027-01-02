import {
  createCrmRecord,
  getCrmRecord,
  listCrmRecords,
  updateCrmRecord,
} from "@/lib/crmStore";
import {
  OUTREACH_DAILY_LIMIT,
  OUTREACH_FROM_ADDRESS,
  OUTREACH_SEND_COOLDOWN_MS,
  ZOHO_SESSION_COOKIE,
  cookieHeader,
  decryptSession,
  encryptSession,
  getCookie,
  getRecentSentSummary,
  indiaCalendarDay,
  isOutreachAdmin,
  refreshZohoAccessToken,
  sendZohoMessage,
} from "@/lib/outreachServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers: noStore });
}

function withSessionCookie(response: Response, session: Parameters<typeof encryptSession>[0]) {
  response.headers.append(
    "Set-Cookie",
    cookieHeader(ZOHO_SESSION_COOKIE, encryptSession(session), 60 * 60 * 24 * 30),
  );
  return response;
}

function validEmail(value: string) {
  return value.length <= 254 &&
    /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(value);
}

export async function POST(request: Request) {
  if (!isOutreachAdmin(request)) return fail("Unauthorised.", 401);
  const session = decryptSession(getCookie(request, ZOHO_SESSION_COOKIE));
  if (!session) return fail("Connect your SPS sales mailbox before sending.", 409);

  try {
    const payload = await request.json() as {
      contactId?: unknown; companyId?: unknown; taskId?: unknown;
      to?: unknown; subject?: unknown; content?: unknown; touch?: unknown;
      confirmedBusinessContact?: unknown; followUpDays?: unknown;
    };
    const contactId = typeof payload.contactId === "string" ? payload.contactId : "";
    const companyId = typeof payload.companyId === "string" ? payload.companyId : "";
    const taskId = typeof payload.taskId === "string" ? payload.taskId : "";
    const to = typeof payload.to === "string" ? payload.to.trim().toLowerCase() : "";
    const subject = typeof payload.subject === "string"
      ? payload.subject.replace(/[\r\n]+/g, " ").trim().slice(0, 180)
      : "";
    const content = typeof payload.content === "string" ? payload.content.trim().slice(0, 5000) : "";
    const touch = payload.touch === "follow_up" ? "follow_up" : "first_touch";
    const followUpDays = Number.isInteger(payload.followUpDays)
      ? Math.min(14, Math.max(2, Number(payload.followUpDays)))
      : 4;

    if (!contactId || !companyId) return fail("Choose a saved company and contact before sending.");
    if (!validEmail(to)) return fail("Enter one valid recipient email address.");
    if (!subject || content.length < 30) return fail("Add a subject and a complete email body.");
    if (to === OUTREACH_FROM_ADDRESS.toLowerCase()) return fail("You cannot send prospect outreach to the sender mailbox.");
    if (payload.confirmedBusinessContact !== true) {
      return fail("Confirm that the recipient is a verified public business contact appropriate for a supplier enquiry.");
    }
    if (!/(unsubscribe|opt[- ]?out|remove this address)/i.test(content)) {
      return fail("Add the opt-out line before sending.");
    }

    const [contact, company] = await Promise.all([
      getCrmRecord("contacts", contactId),
      getCrmRecord("companies", companyId),
    ]);
    if (!contact || !company) return fail("The selected contact or company no longer exists.", 404);
    if (contact.companyId !== companyId) return fail("The selected contact is not linked to this company.");
    if (String(contact.email ?? "").toLowerCase() !== to) return fail("The recipient address does not match the saved contact.");
    if (contact.emailVerified !== true) return fail("Mark the contact's business email as verified before sending.");
    if (contact.doNotContact === true) return fail("This contact is on the do-not-contact list.", 409);

    if (touch === "follow_up") {
      if (!taskId) return fail("Select the follow-up task this email belongs to.");
      const task = await getCrmRecord("tasks", taskId);
      if (!task || task.status !== "open" || task.contactId !== contactId) {
        return fail("This follow-up task is no longer open for this contact.", 409);
      }
      if (contact.replyReceived === true) return fail("A reply has been recorded. Follow-up sending is paused.", 409);
    }

    const existingActivities = await listCrmRecords("activities");
    const priorEmails = existingActivities.filter((activity) =>
      String(activity.recipient ?? "").toLowerCase() === to &&
      ["email_sent", "email_follow_up_sent"].includes(String(activity.type)),
    );
    if (touch === "first_touch" && priorEmails.length > 0) {
      return fail("This contact already has a recorded email. Use a follow-up task instead of starting a duplicate sequence.", 409);
    }
    if (touch === "follow_up" && !priorEmails.some((activity) => activity.contactId === contactId)) {
      return fail("A follow-up cannot be sent until an initial email is recorded for this contact.", 409);
    }

    const today = indiaCalendarDay();
    const sessionSentToday = session.sentDay === today ? session.sentToday : 0;
    const remainingMs = session.lastExternalSendAt
      ? OUTREACH_SEND_COOLDOWN_MS - (Date.now() - session.lastExternalSendAt)
      : 0;
    if (sessionSentToday >= OUTREACH_DAILY_LIMIT) {
      return fail(`The controlled limit of ${OUTREACH_DAILY_LIMIT} external emails for today has been reached.`, 429);
    }
    if (remainingMs > 0) {
      return fail(`Please wait ${Math.ceil(remainingMs / 1000)} seconds before the next external send.`, 429);
    }

    const accessToken = await refreshZohoAccessToken(session.refreshToken);
    const sentSummary = await getRecentSentSummary(accessToken, session.accountId);
    if (sentSummary.sentToday >= OUTREACH_DAILY_LIMIT) {
      return fail(`Zoho Sent confirms the ${OUTREACH_DAILY_LIMIT}-email daily limit has been reached.`, 429);
    }
    if (touch === "first_touch" && sentSummary.recipients.has(to)) {
      return fail("This address appears in your recent Zoho Sent folder. Duplicate first-contact sending was blocked.", 409);
    }

    const result = await sendZohoMessage({
      accessToken, accountId: session.accountId, fromAddress: OUTREACH_FROM_ADDRESS,
      toAddress: to, subject, content,
    });

    const sentAt = new Date().toISOString();
    const nextSession = {
      ...session,
      sentDay: today,
      sentToday: Math.max(sessionSentToday + 1, sentSummary.sentToday + 1),
      lastExternalSendAt: Date.now(),
    };

    let activity = null;
    try {
      activity = await createCrmRecord("activities", {
        type: touch === "follow_up" ? "email_follow_up_sent" : "email_sent",
        companyId, contactId, recipient: to, subject, content, status: "sent",
        messageId: typeof result.messageId === "string" ? result.messageId : "",
        occurredAt: sentAt, source: "crm",
      });
    } catch {
      return withSessionCookie(Response.json({
        sent: true,
        logged: false,
        message: "Zoho accepted the email, but the CRM could not save its activity record. Check Zoho Sent before retrying.",
      }, { headers: noStore }), nextSession);
    }

    if (taskId) {
      try {
        await updateCrmRecord("tasks", taskId, { status: "completed", completedAt: sentAt });
      } catch {
        // Keep the successful send response even if an activity housekeeping update fails.
      }
    }

    let followUpTask = null;
    if (contact.replyReceived !== true) {
      const dueAt = new Date(Date.now() + followUpDays * 24 * 60 * 60 * 1000).toISOString();
      try {
        followUpTask = await createCrmRecord("tasks", {
          title: "Follow up with " + String(contact.name ?? to),
          taskType: "email_follow_up",
          status: "open",
          companyId,
          contactId,
          dueAt,
          notes: "Next step after: " + subject,
          createdFromActivityId: activity.id,
        });
      } catch {
        // The activity still records the sent email; the workspace can add a reminder manually.
      }
    }

    return withSessionCookie(Response.json({
      sent: true, logged: true, recipient: to, sender: OUTREACH_FROM_ADDRESS,
      activity, followUpTask,
      message: "Email accepted by Zoho. " + (followUpTask ? "A follow-up reminder was added to the CRM." : "Check the CRM activity history."),
    }, { headers: noStore }), nextSession);
  } catch (cause) {
    return fail(cause instanceof Error ? cause.message : "Zoho could not send this email.", 502);
  }
}
