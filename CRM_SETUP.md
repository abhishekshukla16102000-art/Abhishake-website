# SPS Nexus Tech CRM setup

This branch adds the private CRM at `/sps-crm`. It does not change the public website routes. The first release is designed for one owner/admin.

## Architecture

- Next.js CRM interface in this website repository.
- Firestore REST API using a server-side Google service account. The service account JSON is an environment secret only.
- OpenAI API for optional business-email drafts. The model is configurable with `OPENAI_MODEL`.
- Zoho Mail OAuth and the Zoho Mail Messages API for delivery from `sales@iabhishekshukla.com`.
- Follow-up automation is deliberately disabled. The current worker lacks a verified atomic send lock and robust reply/bounce/opt-out checks. The workflow is manual-only and never sends email.
- The intended sequence, once those safeguards exist, is one initial email and at most one follow-up about three hours later. Do not enable automation until then.

## Required server environment variables

Add these in the website's Vercel project settings. Use Production and Preview environments as appropriate.

| Variable | Purpose |
| --- | --- |
| `OUTREACH_ADMIN_TOKEN` | Private CRM login token. Generate a long random value (at least 32 characters). |
| `OUTREACH_SESSION_SECRET` | Encrypts the Zoho refresh-token session. Use a separate random value (at least 32 characters). |
| `FIREBASE_PROJECT_ID` | Existing SPS website Firebase project ID: `abhishekshukla-1af6d`. |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Full one-line JSON for a service account with Firestore/Datastore read-write access to that project. Keep server-side only. |
| `ZOHO_CLIENT_ID` | Zoho API Console OAuth client ID. |
| `ZOHO_CLIENT_SECRET` | Zoho API Console OAuth client secret. |
| `OUTREACH_FROM_ADDRESS` | `sales@iabhishekshukla.com`. Zoho must list this address as a valid sender on the authorised mailbox. |
| `OPENAI_API_KEY` | OpenAI API key for email-draft generation. |
| `OPENAI_MODEL` | Optional model override. Default: `gpt-6-luna`. |

Do not add any of these values to source files, commits, screenshots, or chat messages. Do not use the browser Firebase config/API key as a service-account credential.

## Firebase database setup

1. In the Firebase/Google Cloud project `abhishekshukla-1af6d`, confirm that the Firestore database exists.
2. Create a dedicated service account for the CRM backend.
3. Grant that service account the minimum required Firestore/Datastore data read-write role (for example, Cloud Datastore User) on this project.
4. Create a private key and place the complete JSON object into Vercel as `FIREBASE_SERVICE_ACCOUNT_JSON`. It is used only by server routes and is never returned to the browser.
5. Do not grant this service account broad project Owner access.

CRM records are stored in the `accounts`, `leads`, `contacts`, `deals`, `activities`, `followups`, and `suppressions` collections. The encrypted Zoho server session and send-limit state are in `private_settings`.

## Zoho Mail OAuth setup

1. In Zoho API Console, use a Server-based Application.
2. Add this exact redirect URI: `https://www.iabhishekshukla.com/api/outreach/zoho/callback`.
3. Request the scopes required by the existing code: account and folder read access, message read access for reply detection, and message create access for sending.
4. Add the client ID and secret to the Vercel environment.
5. Set `OUTREACH_FROM_ADDRESS=sales@iabhishekshukla.com`.
6. Open `/sps-crm`, unlock with `OUTREACH_ADMIN_TOKEN`, and connect Zoho Mail.
7. Verify the configured sender is present as a valid sending address in the authorised Zoho account. Zoho permits only sender addresses associated with that account.
8. Send a test message to your own mailbox before sending any prospect email.

The OAuth callback stores an encrypted refresh-token session in Firestore when the database secret is configured. This is what allows the scheduled worker to send follow-ups when the CRM page is closed.

## Follow-up worker status

The GitHub workflow is manual-only and makes no API call. The API worker returns HTTP 503 without sending. This is intentional until transactional claiming/idempotency and reliable reply, bounce, and opt-out detection are implemented and tested. No scheduled action or GitHub secret is needed.

## Important operating rules

- Keep USA and UK target companies in scope; California has first priority within US research. Do not enforce a fixed US/UK percentage or California quota. The current dashboard split control is an in-page planning aid and is not persisted.
- Keep BPOs, brokers, agencies, staffing firms, consultants, resellers and competitors out of the direct-client pipeline.
- Only enter verified business contact addresses. Company-only prospect records can be saved without an email; add the decision-maker later.
- Do not send outreach until verifying recipient, suppression status, mailbox authorization and local business-hour rules. The current CRM UI may compose and manually send through Zoho when connected; scheduled follow-up sending is disabled.
- Mark replies and opt-outs promptly. Use **Do not contact** to add an address to the suppression list and cancel its queued follow-ups.
- The daily and cooldown limits are operational safeguards, not a substitute for applicable US/UK email marketing laws or sender-domain authentication.
- OpenAI API usage is billed separately from a ChatGPT subscription. Do not add an API key until the account and usage budget are approved.

## Release status

This is a development patch, not a production-ready CRM. Company/contact data persistence is Firestore-backed; confirm backup/access-control policy before importing real prospect data. Inbox sync, persistent territory settings, automated follow-ups, and reliable bounce detection are not available. A build does not verify credentials, OAuth scopes or sending authorization.
