# SPS Nexus Tech CRM

The private CRM is available at `/sps-crm`. It runs inside the existing Next.js website and uses the existing Vercel project when that project is deployed from this repository.

## Features in this first release

- Company / prospect records for US and UK direct-client targets.
- Decision-maker contacts, verified-email marker and do-not-contact flag.
- Opportunity pipeline: Qualification, Needs Analysis, Solution Fit, Proposal, Negotiation, Closed Won and Closed Lost.
- Email activity history.
- Open follow-up tasks created automatically after a successful CRM email send.
- OpenAI-generated first-contact and follow-up drafts.
- Zoho Mail delivery from `sales@iabhishekshukla.com`.
- One recipient per send, 20 external emails per India calendar day and a five-minute minimum send interval.

The CRM requires manual review and approval for each external email. It creates follow-up reminders, not silent automatic sends. Inbox-reply synchronisation and unattended follow-up sending are intentionally not enabled in this release.

## Required server environment

Set the following in the website's hosting project (Production and Preview as appropriate). Never commit real values to GitHub.

| Variable | Purpose |
|---|---|
| `OUTREACH_ADMIN_TOKEN` | Private CRM unlock token |
| `OUTREACH_SESSION_SECRET` | Encrypts the Zoho OAuth session cookie; use 32+ random characters |
| `FIREBASE_PROJECT_ID` | Firebase project holding the CRM's Firestore database |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | JSON for a server-side service account with Firestore read/write permission |
| `OPENAI_API_KEY` | OpenAI API key used only by the server-side email-draft endpoint |
| `OPENAI_MODEL` | Optional model override; default is `gpt-6-luna` |
| `ZOHO_CLIENT_ID` | Zoho Mail OAuth client ID |
| `ZOHO_CLIENT_SECRET` | Zoho Mail OAuth client secret |

The Firebase service account must belong to the project ID above. Grant only the minimum Firestore data access required by the application. The default Firestore database must be created before using the CRM. The browser never receives the service account JSON or the OpenAI / Zoho secrets.

## Zoho Mail OAuth

Register this exact callback URL in the Zoho server-based OAuth client for the production website origin:

`https://www.iabhishekshukla.com/api/outreach/zoho/callback`

Use the India accounts and mail data centres. The user must approve the requested mailbox-account, folders, message-read and message-create permissions. The connected Zoho account must contain `sales@iabhishekshukla.com` as its primary mailbox or an authorised send-as address. If that address is only an alias and Zoho does not permit it for API sending, the connection check will fail rather than silently send from another address.

## First-use checks

1. Confirm the required environment variables have been added to the hosting project.
2. Confirm the default Firestore database exists in the selected Firebase project.
3. Open `/sps-crm` and unlock with the private admin token.
4. Connect Zoho Mail and verify that the sender shown is `sales@iabhishekshukla.com`.
5. Add one test company and contact, mark the public business email as verified, and use a self-owned test address only after a dedicated test workflow is added. Do not use a real prospect for the first connection test.
6. Verify the CRM can create and reload records before using prospect data.
7. Generate and review a draft before enabling external sending.

## Safety and operating rules

- Keep the repository free of credentials, exported prospect data and private contact lists.
- Do not upload customer or prospect-sensitive information unless necessary and lawfully obtained.
- Mark opt-outs and suppress those addresses before any further outreach.
- Record replies in the contact profile; open follow-up reminders are paused when a reply is manually recorded.
- The current send endpoint blocks duplicate first-contact emails, checks the Zoho Sent folder and enforces the daily limit / cooldown.
- A send accepted by Zoho but not saved to CRM is reported as such. Check Zoho Sent before retrying.
