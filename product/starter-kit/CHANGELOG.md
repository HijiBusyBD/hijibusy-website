# CHANGELOG

Format: Keep a Changelog (keepachangelog.com). Versioning: semver with a
`-draft.N` suffix while the kit is unpublished and unexecuted.

## [1.0.0-draft.1] — 2026-12-10

First draft of the HijiBusy AI Automation Starter Kit.

### Added

- `email-triage.json` — Gmail trigger → LLM intent classification
  (support/sales/general/spam) → priority 1–3 → Slack routing → draft reply
  (human-review only, never auto-sent) → Google Sheets log.
- `research-automation.json` — daily schedule → Tavily search → per-source
  LLM summaries → cited markdown report → email delivery.
- `document-extraction.json` — webhook (PDF, `data` field) → text
  extraction → defined-schema LLM extraction → Code-node schema validation
  → plain-language summary → JSON response.
- `README.md` — kit index and quick start.
- `INSTALL.md` — step-by-step n8n import and per-workflow setup.
- `ENVIRONMENT.md` — `$env` variable reference (`OPENAI_API_KEY`,
  `TAVILY_API_KEY`, `REPORT_RECIPIENT_EMAIL`) and cost knobs.
- `CREDENTIALS.md` — OpenAI, Gmail OAuth/IMAP, Slack, Google Sheets,
  Tavily, SMTP setup.
- `TROUBLESHOOTING.md` — error table, execution reading, retry/error-workflow
  guidance, known limits.
- `SECURITY.md` — data-flow matrix, secrets handling, API-cost guidance,
  pre-scale checklist.

### Known limits (draft)

- Workflows have **not** been executed against a live n8n instance. Node
  `typeVersion`s may need upgrading on import — verify against your n8n
  version.
- No OCR fallback for scanned PDFs.
- No approval/reject UI for email-triage drafts (sheet only).
- document-extraction webhook is unauthenticated by default — see
  SECURITY.md §3 before exposing it.

[Unreleased]: planned v1.0.0 — first live-verified release. Reaching it
requires: import + manual run of all three workflows on a real n8n 1.x,
placeholder replacement confirmed end-to-end, webhook auth added.
