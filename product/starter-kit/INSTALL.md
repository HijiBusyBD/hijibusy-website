# INSTALL — HijiBusy AI Automation Starter Kit

Step-by-step import and setup. Read SECURITY.md before your first run.

> The workflows in this kit have **not** been executed against a live n8n
> instance. Before relying on anything here, **verify against your n8n
> version**: import, open each node, confirm the parameters match what your
> installed node version expects, and run manually before activating.

## 0. Prerequisites

- n8n 1.x, self-hosted or n8n Cloud. Check yours: n8n UI → Settings → About
  (or `n8n --version` on the server).
- Node.js 18+ if self-hosting.
- An OpenAI API key (CREDENTIALS.md).
- The accounts each workflow needs (see the per-workflow table below).

| Workflow | Credentials needed |
|---|---|
| email-triage | Gmail OAuth2, Slack, Google Sheets, OpenAI |
| research-automation | Tavily, OpenAI, SMTP (outbound email) |
| document-extraction | OpenAI only |

## 1. Set environment variables

Self-hosted: put the keys from ENVIRONMENT.md into your `.env` next to n8n
and restart n8n.

n8n Cloud: there is no `.env`. Go to each HTTP Request node that reads
`$env.OPENAI_API_KEY` (or `$env.TAVILY_API_KEY` / `$env.REPORT_RECIPIENT_EMAIL`)
and replace the `$env` expression with an n8n **variable** you create under
Settings → Variables, or paste the value into the credential instead.
Never paste secrets into node parameters on instances other people can read.

## 2. Create credentials

Follow CREDENTIALS.md for OpenAI and Gmail/IMAP, and the short sections for
Slack, Google Sheets, Tavily and SMTP. Note each credential's name — after
import, every node referencing `REPLACE_WITH_YOUR_CREDENTIAL_ID` must be
re-pointed to your credential (open the node, Credentials → select yours).

## 3. Import a workflow

1. Open the n8n editor.
2. Top-left menu (⋯ or Workflows) → **Import from File**.
3. Pick e.g. `email-triage.json`.
4. The canvas should show the nodes wired. If a node shows a version
   warning, this is expected: n8n upgrades node versions between releases.
   Open the node, confirm/upgrade, and check its parameters still line up
   with the descriptions below.

## 4. Per-workflow setup

### email-triage.json

1. **Gmail Trigger** — select your Gmail credential. The default poll is
   every 5 minutes; raise it if you want.
2. **Classify Intent / Draft Reply (OpenAI)** — the HTTP Request nodes read
   `$env.OPENAI_API_KEY`. Default model `gpt-4o-mini`; change in `jsonBody`
   if you like.
3. **Route By Category** — the Switch sends `support` → support channel,
   `sales` → sales channel, `spam` and `general` on to the draft-reply path.
4. **Notify Support/Sales Channel** — replace
   `REPLACE_WITH_SUPPORT_CHANNEL_ID` / `REPLACE_WITH_SALES_CHANNEL_ID` with
   your Slack channel IDs (Slack → channel → View details → ID at the
   bottom).
5. **Log To Google Sheets** — replace `REPLACE_WITH_YOUR_SHEET_ID` with a
   spreadsheet ID, and create a tab named `email-triage-log` with header
   row: `timestamp, messageId, sender, subject, category, priority,
   reasoning, draftReply`.
6. Run manually: send yourself a test email, wait for a poll, watch each
   node's output. **The workflow never sends email** — drafts land in the
   sheet for human approval.
7. Activate.

### research-automation.json

1. **Set Research Topic** — replace `REPLACE_WITH_YOUR_RESEARCH_TOPIC`.
2. **Search Web (Tavily)** — reads `$env.TAVILY_API_KEY`. Get a key at
   tavily.com. To use a different search API, edit this one node: keep the
   output field `results` (array with `title`, `url`, `content`) and the rest
   of the workflow still works.
3. **Daily Schedule** — defaults to every 24 h.
4. **Email Report** — reads `$env.REPORT_RECIPIENT_EMAIL`; select your SMTP
   credential. (To deliver to Slack or Notion instead, replace this final
   node.)
5. Run manually, check the report email, then activate.

### document-extraction.json

1. **Receive Document (Webhook)** — path defaults to `doc-extraction`;
   note the full production URL shown on the node. n8n Cloud uses the
   registered webhook domain; self-hosted needs a public URL.
2. **Extract PDF Text** — expects the file in the binary property `data`
   (n8n's default for webhooks). POST with multipart/form-data, field name
   `data`.
3. **Extract Structured Data / Plain Language Summary** — OpenAI via
   `$env.OPENAI_API_KEY`. The schema being extracted is in the system
   prompt of the first node; edit it to your document type.
4. **Validate Schema** — a Code node; it throws when the LLM output misses
   required keys. That is intended: no silent bad data.
5. Test:

```bash
curl -X POST "https://YOUR-N8N/webhook/doc-extraction" \
  -F "data=@invoice.pdf"
```

6. The HTTP response is the JSON result plus the plain-language summary.

## 5. First-run checklist

- [ ] Every `REPLACE_WITH_...` placeholder gone
- [ ] Every credential node bound to a real credential
- [ ] One manual execution per workflow, all nodes green
- [ ] Error workflow / retry policy decided (TROUBLESHOOTING.md §4)
- [ ] API spend cap reviewed (SECURITY.md §5)

## 6. Updating

New kit versions land in CHANGELOG.md. Re-import the new JSON as a
*copy* (n8n: Import from File into a fresh workflow), diff against your
adjusted version, then port your changes — your live workflow keeps running
untouched.
