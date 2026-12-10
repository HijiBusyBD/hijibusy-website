# SECURITY — privacy, data flow, cost

## 1. What data goes where

| Workflow | Reads | Sends to OpenAI | Sends elsewhere | Stored |
|---|---|---|---|---|
| email-triage | Your Gmail inbox (subjects, senders, bodies) | Subject, sender, body text (classification + draft) | Slack: sender, subject, category, priority. Google Sheets: full record incl. draft. | Google Sheet you own |
| research-automation | Web search results for your topic | Result titles, URLs, content snippets | Tavily (your query), your SMTP (report email) | Your mailbox |
| document-extraction | PDF you POST to the webhook | Full extracted text of the document | Nothing else | Not stored by the workflow (returned in HTTP response) |

Your document and email content transits: your n8n server → OpenAI's API →
their retention terms. OpenAI API inputs are, by their current policy, not
used for training. Read their terms before sending anything confidential:
openai.com/policies. The same applies to Tavily for research queries.

## 2. What NOT to run through this kit

- Health, financial, or legal documents you would not email a stranger.
- Other people's personal data beyond what your business already lawfully
  holds. You remain the data controller; the kit processes, it does not own
  anything.
- Anything under a contract that bars third-party LLM processing.

If in doubt: the workflows are yours to edit — swap the HTTP Request node
for a local model endpoint and the rest still runs.

## 3. Secrets handling

- All API keys live in environment variables or n8n credentials. The
  workflow JSON files contain **no real secrets** — only
  `REPLACE_WITH_...` placeholders. Keep it that way: never paste a real key
  into a node parameter to "test quickly", and strip credentials before
  sharing any workflow export.
- n8n exports bind credentials by ID, not value, so sharing your adjusted
  JSON is safe as long as the IDs are not sensitive to you.
- The document-extraction webhook is unauthenticated by default. Anyone
  with the URL can spend your OpenAI credits. Add auth before real use:
  n8n Webhook node → "Authentication" → Basic/Header auth, and put the
  secret in a credential, not the workflow.

## 4. Blast radius

- email-triage never sends email. Worst case: a wrong draft logged in a
  sheet, or a misrouted Slack ping. The mailbox is untouched.
- research-automation sends one email per run. Worst case: spam to one
  address you control.
- document-extraction writes nothing. Worst case: API spend (below).

## 5. API cost guidance

Rough order of magnitude, assuming `gpt-4o-mini` (~$0.15 / 1M input tokens,
~$0.60 / 1M output tokens as of this draft — check current pricing, this
changes):

| Workflow | Per run | Notes |
|---|---|---|
| email-triage | ~2 emails processed per new email, under $0.001 typical | Cost scales with inbox volume, not poll rate. |
| research-automation | 6 calls for 5 sources, ~$0.005–0.02 | Daily by default: pennies per month. |
| document-extraction | 2 calls per document, ~$0.002 typical long PDF | Public webhook + no auth = unbounded. Cap it. |

Rules before scale:

1. Set a monthly spend cap at platform.openai.com → Settings → Limits. Do
   this first, today.
2. Keep `gpt-4o-mini` until you have a reason; the prompt quality in these
   workflows does not need a larger model.
3. Add webhook auth (§3) before sharing the document-extraction URL.
4. If a bill looks wrong: check the OpenAI usage dashboard per-key — the
   kit has no other spend path.

## 6. Checklist

- [ ] Spend cap set
- [ ] Webhook authenticated (before real use)
- [ ] No secrets in any parameter, only credentials/$env
- [ ] You know which mailbox/sheet/channel each workflow touches
- [ ] You have decided what data is out of bounds (§2)

This kit is not audited, not certified, and not penetration-tested. It is
documented engineering starting points; the security posture of your n8n
host (TLS, access control, backups) is yours to own. Verify against your
n8n version before production use.
