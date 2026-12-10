# ENVIRONMENT — variable reference

Self-hosted n8n reads these from the `.env` file next to n8n (restart n8n
after changing). n8n Cloud has no `.env` — see INSTALL.md §1 for the
variable-substitution route.

| Variable | Used by | What it is |
|---|---|---|
| `OPENAI_API_KEY` | all three workflows | OpenAI API key. Read by HTTP Request nodes as `Bearer {{$env.OPENAI_API_KEY}}`. |
| `TAVILY_API_KEY` | research-automation | Tavily search API key, sent in the search POST body. |
| `REPORT_RECIPIENT_EMAIL` | research-automation | Address the daily report is emailed to. |

Example `.env` (self-hosted):

```dotenv
OPENAI_API_KEY=sk-...
TAVILY_API_KEY=tvly-...
REPORT_RECIPIENT_EMAIL=you@example.com
```

## Notes

- If you switch the HTTP Request nodes to a different provider (an
  OpenAI-compatible proxy, Anthropic, Azure OpenAI), add the matching
  variable, e.g. `OPENAI_BASE_URL`, and change the node URL — do not edit
  the key into node parameters on shared instances.
- The email-triage workflow does not read secrets from `$env` for Gmail,
  Slack or Sheets: those go through n8n credentials (CREDENTIALS.md).
- Rotate any key that ends up in a log, a screenshot, or a chat message.

## Cost-relevant knobs

| Knob | Where | Effect |
|---|---|---|
| Poll interval | Gmail Trigger (5 min default) | More polls → more LLM calls per email volume (one call per email, not per poll). |
| `max_results` | research-automation, `Set Research Topic` `resultCount` (default 5) | 5 sources = 6 LLM calls per run (5 summaries + 1 synthesis). |
| Model | every OpenAI node `jsonBody` (`gpt-4o-mini` default) | The dominant cost lever. See SECURITY.md §5. |
