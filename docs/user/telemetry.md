# Diagnostics and feedback

The T3 Code environment stores feedback reports and diagnostic traces on its host; these features do not upload them to T3.

## Agent feedback

Optional tool for agents to record T3 Code bugs or missing capabilities. Configure in **Settings → Labs → Agent feedback**:

- **Off** (default): Feedback tools and `t3 feedback` are disabled.
- **When I ask**: Agents record a report only when you ask, shown as an interactive approval card before it is saved.
- **Automatic**: Also records minimal reports (problem kind + tool/command name only—no text or conversation) when an agent hits a T3 tool failure; enables `t3 feedback` CLI reporting (up to 10 reports per hour outside a turn).

Approval cards show exact payloads (expected/actual/workaround, turn outline with no text, and optional **Include the conversation** up to 16 KB). File paths, usernames, hostnames, git remotes, and secret-like strings are scrubbed before saving, and reports use one-off random IDs. Inspect local reports with `t3 feedback list [--json]`.

## Agent activity for mobile notifications

**Settings → Sharing & access → Publish agent activity** sends project/thread titles, model names, and turn status to the T3 Connect relay for [mobile notifications and live activities](./mobile-notifications.md). This is independent of diagnostics—turn it off directly on the host if you don't want it.

## Local traces and settings

The server always writes a local NDJSON trace file, and **Settings → Maintenance → Diagnostics** exposes trace tools and event-loop stall data. See [Observability](../operations/04_observability.md#local-traces-and-event-loop-stalls) for paths and commands.
