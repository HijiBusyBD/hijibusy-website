# HijiBusy AI Automation Starter Kit — v1.0.0-draft.1

A practical collection of n8n workflow starting points for AI-powered business
tasks: email triage, research automation, and document extraction.
Independently installable, fully documented.

> **Status: DRAFT.** These workflows have **not** been executed against a live
> n8n instance yet. They are valid n8n 1.x export-format JSON, but before
> relying on them, **verify against your n8n version** (see INSTALL.md). Never
> describe this kit as "tested" — it is not.

## What's in the kit

| File | What it is |
|---|---|
| `email-triage.json` | n8n workflow: reads new Gmail, classifies intent with an LLM, scores priority, routes to Slack, drafts a reply for human review, logs to Google Sheets. |
| `research-automation.json` | n8n workflow: takes a topic on a schedule, searches the web via Tavily, summarises each source, synthesises a cited report, emails it. |
| `document-extraction.json` | n8n workflow: receives a PDF via webhook, extracts text, runs a defined-schema LLM extraction, validates the JSON, returns structured data plus a plain-language summary. |
| `INSTALL.md` | Step-by-step n8n import and setup, per workflow. |
| `ENVIRONMENT.md` | Reference for every environment variable the workflows read. |
| `CREDENTIALS.md` | Setting up OpenAI and Gmail/IMAP (plus Slack, Google Sheets, Tavily, SMTP) credentials in n8n. |
| `TROUBLESHOOTING.md` | Error handling: common failures, what they mean, how to fix. |
| `SECURITY.md` | Privacy, data flow (what leaves your machine), and API-cost guidance. |
| `CHANGELOG.md` | Version history. This release: v1.0.0-draft.1. |

## Quick start

1. Install n8n 1.x (self-hosted or n8n Cloud). See INSTALL.md.
2. Copy the variables from `ENVIRONMENT.md` into your n8n environment
   (`.env` for self-hosted, instance variables for Cloud).
3. Create the credentials listed in `CREDENTIALS.md`.
4. In the n8n editor: **Workflows → Import from File**, pick a `.json` from
   this folder.
5. Walk the workflow top to bottom, replacing every
   `REPLACE_WITH_...` placeholder (channel IDs, sheet ID, topic, webhook path
   secrets).
6. Run it once manually, inspect every node's output, then activate.

## Workflow overview

| Workflow | Trigger | Inputs | Outputs |
|---|---|---|---|
| AI Email Triage | Gmail Trigger (5-min poll) | New email | Slack routing, draft reply (never auto-sent), Google Sheets log |
| AI Research Automation | Schedule (daily) | Topic, result count | Cited markdown report by email |
| Document Extraction & Summarisation | Webhook (POST, multipart `data` field) | PDF file | Validated JSON + plain-language summary as HTTP response |

## Requirements

- n8n 1.x (self-hosted or n8n Cloud)
- OpenAI API key (or any OpenAI-compatible endpoint — the workflows call
  `https://api.openai.com/v1/chat/completions` via HTTP Request, so you can
  point them at Anthropic-compatible proxies with minor edits)
- Gmail OAuth (email triage) or any IMAP mailbox with an IMAP trigger variant
- Slack, Google Sheets, Tavily, SMTP accounts — only for the workflows that
  use them

## Scope and limits

- API costs are billed by the provider. The kit includes no credits. Read
  SECURITY.md before running anything at scale.
- The included license permits modification and personal/business use of the
  workflows. Redistribution and resale of the files themselves is not permitted.
- Every workflow uses standard n8n node types, but node `typeVersion`s drift
  between n8n releases. If import shows a version warning, verify against your
  n8n version and let n8n upgrade the node, then re-check the parameters.

## Support

Setup questions covered by this documentation: email or WhatsApp via
hijibusy.com.bd. The kit is designed to be independently installable — the
docs are the product.
