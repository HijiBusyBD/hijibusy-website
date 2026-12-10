# TROUBLESHOOTING — errors and error handling

Work through top to bottom. Nothing here is version-specific magic: read the
execution log of the failed node (click the node → Executions tab of the
run) and match the message below.

## 1. Common errors

| Symptom | Meaning | Fix |
|---|---|---|
| Import shows "unknown node" or a version badge | Node type/typeVersion not in your n8n build | Verify against your n8n version; upgrade n8n or the node, re-check parameters. Expected for kits crossing minor releases. |
| `401` from api.openai.com | `OPENAI_API_KEY` missing, wrong, or no credit | Check `$env` resolves (pin a dummy node evaluating `{{ $env.OPENAI_API_KEY !== undefined }}`), add billing at platform.openai.com. |
| `JSON.parse` fails in **Parse Classification** | LLM returned non-JSON (model drift, prompt too long) | The node uses `response_format: json_object`; confirm your endpoint supports it, and retry — add `max_tokens` if truncating. |
| Gmail Trigger never fires | OAuth consent not completed, or no new mail since last poll | Reconnect the credential; send a fresh test email; lower the poll interval while debugging. |
| Slack `channel_not_found` | Placeholder ID or bot not invited | Replace the channel ID; `/invite @bot` in that channel. |
| Google Sheets `Error: The document id is invalid` | Sheet ID placeholder or tab missing | Real ID in the node; tab named exactly `email-triage-log`; header row present. |
| Tavily `432`/`401` | Key wrong or quota exhausted | Check `TAVILY_API_KEY`, plan limits at tavily.com. |
| Webhook "not registered" in doc-extraction | Workflow not active, or URL typo | Save and activate the workflow; n8n Cloud needs the production URL from the node. |
| **Extract PDF Text** returns empty | Scanned/image PDF — no text layer | The kit has no OCR node. Route such files to an OCR service first, or reject them upstream. This is a known limit. |
| **Validate Schema** throws "missing keys" | LLM omitted a schema field | Intentional failure — no silent bad data. Re-run; if persistent, tighten the system prompt (it already demands empty strings over omissions). |
| `ECONNREFUSED` / timeouts on self-host | n8n server can't reach api.openai.com | Outbound proxy/firewall. Set `HTTP_PROXY`/`HTTPS_PROXY` for the n8n process. |

## 2. Expression mistakes when editing

After you edit node names, expressions like
`{{ $('Extract Email Fields').item.json.subject }}` break silently (empty
string). Rule: rename a node → search the workflow for the old name (n8n:
Ctrl/Cmd-F in the canvas) and update every `$('<name>')` reference.

## 3. Reading an execution

Executions list → failed run → click any red node → **Output** pane. The
error message, the input it got, and the expression values are all there.
95% of fixes are: credential not bound, placeholder left in, or an `$env`
variable that doesn't exist on your instance.

## 4. Adding real error handling

The kit ships minimal: nodes fail, the execution turns red, that's it. For
production, add:

1. An **Error Workflow** (n8n Settings → default error workflow): a small
   workflow with an Error Trigger → Slack/email node, so failures ping you.
2. **Retry on fail**: node → Settings → "Retry On Fail" (3 attempts, 2000 ms
   default). Good on the OpenAI and Tavily HTTP nodes (rate limits).
3. **Continue (using error output)** only where you can tolerate a skipped
   item; never on Validate Schema.
4. For email-triage: since drafts are human-reviewed, a failed run means one
   untriaged email, not data loss — the mailbox is the source of truth.

## 5. Known limits of this draft

- No OCR fallback in document-extraction (see §1).
- Draft replies in email-triage are written to the sheet only; there is no
  approval/reject UI — that is your v1 extension to build.
- research-automation has no "same topic, only new sources" dedup; the
  synthesis node sees all of the run's results fresh.
- Nothing here has been run against a live n8n instance. If your first
  import shows errors the table above doesn't cover, the node parameter
  layout of your n8n release differs — compare the node's expected fields
  with what the workflow sets, adjust, and re-verify.
