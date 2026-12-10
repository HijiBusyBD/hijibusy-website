# CREDENTIALS — setup

All credentials are created in n8n: **Credentials → Add credential**, then
selected on the node. After importing the workflows, open each node and bind
the `REPLACE_WITH_YOUR_CREDENTIAL_ID` references to your real credential.

## OpenAI (all three workflows)

The workflows call OpenAI through plain **HTTP Request** nodes, so no n8n
OpenAI credential is strictly required — the key travels as a header read
from `$env.OPENAI_API_KEY`.

1. Create a key at platform.openai.com → API keys.
2. Put it in `.env` (self-hosted) or an n8n variable (Cloud) — see
   ENVIRONMENT.md.
3. Optional hardening: at platform.openai.com → Settings → Limits, set a
   monthly spend cap. Do this before the first run.

If you prefer n8n's managed credential instead: create an "OpenAI" credential
with the same key, and swap the HTTP Request nodes for the OpenAI node — the
prompts are in the `jsonBody` and transfer as-is. This is optional; the kit
ships with HTTP Request because it survives n8n version drift better.

## Gmail (email-triage)

Preferred: **Gmail OAuth2**, scoped by n8n automatically (read mail).

1. In n8n: Add credential → Gmail → the OAuth screens open. Sign in with the
   mailbox account, approve.
2. Bind it on the **Gmail Trigger** node.
3. Polling (not push) is the default; the trigger node's "Event" setting can
   switch to push (n8n Cloud or a public webhook URL needed).

Gmail workspace accounts: ask your admin to allow the n8n OAuth app, or
create your own Google OAuth client (n8n docs: "Google OAuth2 single service
credential") and paste its client ID/secret into the credential before
connecting.

### IMAP alternative

If you do not use Gmail: delete the Gmail Trigger, add an **Email Trigger
(IMAP)** node, and point `Extract Email Fields` at it. The Set node already
reads plain-text and HTML bodies generically; adjust the sender expression if
your IMAP node names the field differently (check the node's output pane).

## Slack (email-triage)

1. Create an app at api.slack.com/apps → From scratch.
2. OAuth & Permissions → add scopes `chat:write` (posting is all the
   workflow does).
3. Install to workspace → copy the Bot User OAuth token.
4. n8n: Add credential → Slack API → paste token.
5. Invite the bot (`/invite @yourbot`) into the target channels, or the
   `channel_not_found` error will fire.

## Google Sheets (email-triage)

1. n8n: Add credential → Google Sheets OAuth2 → connect.
2. If your Google Workspace blocks the default n8n client, create your own
   OAuth client (n8n docs: "Google OAuth2") and fill client ID/secret first.
3. The workflow needs a spreadsheet whose ID goes into the Log node, with a
   tab named `email-triage-log` and the header row from INSTALL.md §4.

## Tavily (research-automation)

1. Sign up at tavily.com, copy the API key.
2. It is read from `$env.TAVILY_API_KEY` — no n8n credential needed.

## SMTP (research-automation)

n8n: Add credential → SMTP. Use your mailbox provider's SMTP host, port 465
(SSL) or 587 (STARTTLS), and your username/password or an app password
(Gmail: create an App Password; regular passwords are rejected).

## Security rules for all credentials

- One credential per purpose; do not reuse a personal account key for team
  workflows.
- Delete unused credentials from n8n when you stop using a workflow.
- If a key may have leaked (log, screenshot, shared node export), rotate it
  at the provider first, update n8n second.
