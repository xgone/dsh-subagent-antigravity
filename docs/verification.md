# Verification record

This file records what was actually exercised for this provider. It is written
for maintainers: identities, workspace paths and account details are redacted,
because the published record is engineering evidence, not a session transcript.

## Protocol and lifecycle checks

- `npm run check` parses every runtime module with `node --check`.
- `npm test`: 62 tests passed. Coverage includes Agy quota parsing and cancellation, the pure stream-json mapping (argv, turn encoder, tool kind/title/output, disjoint token accounting, finish reasons), the child-session state machine against a fake CLI (lazy `init`, tool ACTIVE→DONE, persisted conversation resume, interrupted-turn fail-closed, cancellation), the LLM adapter chunk contract, the `agy_progress` proxy, continuable provider wiring, Agent-scoped subagent-tool restrictions, manifest peers, and Session status projection.
- `node scripts/probe-stream-session.mjs "<task>"` drives one real `agy 1.5.18` turn through session → adapter → progress tool. Observed: a `tool-calls` finish for `printf stream-ok`, the proxy returning the real command output, then streamed text and `finish {kind:'stop'}` with usage.
- `npm run verify:release` refuses machine-local paths and credential-shaped
  strings in every publishable file.

## Failure that motivated the streaming fallback

- One delegated review accepted by the provider ended with a terminal `result`
  whose `status` was `SUCCESS` but whose `response` was blank. The provider
  correctly refused to report success and the parent received a safe
  `invalid-result` diagnostic instead of an answer.
- Cause: the review ended after the assistant text had already streamed in
  `step_update` deltas, so the terminal envelope carried no final response.
- Fix: `NdjsonEventFeed.agentText` retains the last completed `agent_response`
  text, and the provider forwards it as partial error output when the terminal
  `response` is blank. The run is still reported as `invalid-result`; an
  incomplete result is never promoted to `completed`.
- The unattended permission posture used by that deployment could not answer
  approval prompts. `permissionMode` now exposes the posture in the Plugins
  form so an operator can choose a sandbox-safe or fully permissive mode
  deliberately; the default is now `default`.

## Regression: automatic delegation was only advisory

- Reported symptom: with automatic delegation on, the parent model still chose
  DSH's built-in `subagent` tool, so work went to a local child instead of Agy.
- Cause: the switch only added a system-prompt section. Tool declarations are
  provider-owned, so prompt guidance could not remove the built-in tools.
- Fix: while the switch is on, the plugin applies an Agent-scoped
  `tools.restrict({ deny })` for `subagent` and `subagent_fork`, re-applies it
  to Agents created later and to tools registered later, and disposes every
  restriction when the switch turns off or the plugin unloads. A `tools.guard`
  backstop blocks an in-flight call, or a same-named scope-local shadow that the
  inherited-tool mask cannot hide.
- Live check: with the switch on, the parent request's tool list contained
  `subagent_antigravity` and no `subagent`/`subagent_fork`; the Agy child ran,
  the child appeared under the header's "N 个子智能体" tree, and the completion
  notice relayed the result.
  With the switch off, `npm test` asserts both built-in names are visible again.

## End-to-end round trip (stream-json child Session)

- An isolated Profile (`agy-stream-test`) was created from the shipped web
  template and contained only the base bundle, the web app bundle and this
  bundle. It shares the operator's DSH home, so it reuses the real model
  credentials; it has no remote-auth bundle.
- A Session was started through the Web app and the model was asked to delegate
  one task with `subagent_antigravity`.
- Result: the parent received a child id, then the completion notice; the
  parent relayed the child's answer (`dsh-ok`) and did not run the command
  itself. The child appeared in the header tree as `1 个子智能体` → a
  continuable child ("可继续") with 14.6K child tokens.
- The child Session log shows the exact bridge: step 1 is an assistant
  `agy_progress` tool-call (`callId s2`, title `printf dsh-ok`, kind `execute`,
  `rawInput {CommandLine:"printf dsh-ok"}`); its tool result is the CLI's real
  tool output (`Created At … Command output:\ndsh-ok`); step 2 is the assistant
  text `dsh-ok` with mapped usage; `turn/end` is `completed`.
- Opened from the header tree, the child transcript renders the task prompt and
  the streamed answer; the DSH step summary reads `1 轮 2 步`.

## Agy quota indicator

- Live Slot inspection confirmed `conversation.composer.dock` is a session-scoped
  list below the composer card with no replacement risk. The existing `activity`
  and `usage` entries occupy orders 0 and 1; the plugin adds an independent Agy
  entry at order 2. `shell.bottom` is a single replacement slot and is not used.
- The Host queries the local CLI with
  `agy --print /usage --output-format json --print-timeout 30s`, reads
  `remaining_fraction` and `reset_time`, caches the result for 60 seconds, and
  serves it through the owner-authenticated Connection route
  `/api/xgone/agy-quota`. The browser reads the document-relative route and does
  not call Google APIs directly. The dock reading shows remaining percentages
  only; clicking or tapping the pill opens a narrow panel with the next reset
  time and one progress bar per quota bucket (window names follow the active
  locale), plus the last refresh. The pill shares the host dock’s transparent
  resting background and its secondary font scale. The pill uses a flex
  `order` above the shipped dock entries so it renders to the right of the
  hard-coded ContextMeter at the row end. The click panel anchors its bottom
  edge above the pill (translateY(-100%)) with a space-derived max height, so a
  taller rendered panel cannot overlap the dock.
- Automated checks passed: `npm test`, `npm run check`, and
  `npm run verify:release`. Plugin Manager returned `restart-required` after the
  package was linked from its local directory. A live Slot query now shows the
  `xgone-antigravity-quota` entry at order 2, but the browser page is at the
  login screen and the Host quota response has not been exercised in this
  runtime. Restart DSH and authenticate before claiming a rendered/data-path
  verification.

## Child-session progress rows in the web UI

- First observation: the child transcript rendered each Antigravity step as a
  bare `工具调用 · agy_progress · s2` row. Cause: the web client classifies tool
  names against its own built-in map (`classifyTool` → `TOOL_VARIANTS`) and has
  no use for Host-side `presentCall`; an unknown name falls back to the generic
  row, so command and output were invisible.
- Fix: the plugin registers a keyed client tool view
  (`tool.call.toolview`, key `agy_progress`) that renders the command, its state
  (`preparing`/`running`/`done`/`failed`) and the CLI's real output in an
  expandable block (auto-expanded on failure).
- Verified in the isolated profile: expanding `已完成 → 已调用工具` now shows
  `▸ printf UI-CARD-OK  done  show output`, and expanding shows the CLI's own
  `Created At … Command output: UI-CARD-OK`.
- Remainder: DSH still groups a finished turn and its tool calls into two
  collapse levels; the row itself is now informative but the transcript needs
  those expansions.
- Second pass added the row's native-like detail: kind glyph, duration, exit
  code, an openable workspace path (via the tool view's `openFile`), and the raw
  arguments in the expanded body. Verified in the isolated profile with a
  `run_command` row (`$ printf ROW2  done  1.6s  exit 0`) and a `read_file` row
  (path + `. /antigravity-subagent/cordis.patch.yml` link).
- Continuation verified end to end: after the child settled, a new message in
  the child session answered `ROW2` from the earlier turn — the CLI process had
  already exited, so this exercised the `--conversation` resume path. The child's
  Trajectory tab showed both turns and all four steps.

## Narrow-viewport quota reading

- The composer dock is shared by desktop and phone layouts. With the full
  per-window reading the pill competed with the host's own truncated stats at
  390 px.
- Fix: a `matchMedia('(max-width: 480px)')` listener switches the pill to one
  tightest-remaining value (`Agy·99%`); the full reading stays in `aria-label`,
  the hover title and the panel.
- Verified under a 390×844 mobile emulation: pill text `Agy·99%`, full
  `aria-label` retained, panel opened at width 240 anchored above the pill
  inside the viewport; at 1280 px the pill still reads
  `Agy 额度 周 99% · 5 小时 100%`.

## Quota probe must never open a login window

- Reported: with `agy` signed out, the composer quota probe repeatedly opened
  the Google OAuth page, because `agy --print /usage` starts an interactive
  login (`open <accounts.google.com…>`) when it has no credentials, and the
  browser requested the route on a one-minute interval.
- Reproduced with a scrubbed `HOME` and a stubbed `open`: the CLI invoked the
  opener and then printed `Authentication required` to stderr (JSON stdout:
  `status: ERROR`, `error: authentication failed or timed out`, exit 1).
- No CLI knob disables it: `AGY_CLI_NONINTERACTIVE_HEADLESS`, `CI`, `BROWSER`,
  and unknown `--settings` keys either still opened the browser or were
  rejected.
- Fix, three parts: (1) the probe process gets a private PATH whose
  `open`/`xdg-open`/`sensible-browser`/`x-www-browser` shims exit immediately,
  so a desktop window can never appear; (2) stderr is polled at 200 ms so the
  stable `auth` state is reported and the process torn down immediately; (3)
  an `auth` result is cached for ten minutes and the pill says the user must
  sign in from a terminal.
- Verified with a real CLI and a scrubbed home: `reason: auth` in 210 ms,
  **zero opener invocations**.

## Plugins-form configuration coverage

- The Config page (`plugins.row.config`) only exposes volatile fields: the Host
  throws `Config field "…" is not volatile` for anything else, and the form's
  value snapshot omits non-volatile keys. That is why `command`/`model`/`effort`/
  `agent`/`env` never appeared in the form before.
- Fix: those fields plus both shutdown graces are `volatile()` in the schema,
  and the running plugin resolves them through `volatileValue()` at the spawn /
  probe / teardown use point.
- Verified in the isolated profile: the form now shows
  `agy 可执行文件 = /Users/…/.local/bin/agy`, `stdin EOF 后 = 6000`,
  `终止分级之间 = 3000`; setting 推理强度 to `high` and saving reported `已保存`,
  wrote `effort: high` into the profile's `cordis.patch.yml`, and the entry kept
  running (no restart).

## Review fixes: end-to-end smoke (isolated plugin-only profile)

Profile `agy-e2e` (shipped web template + this bundle only, `permissionMode:
dangerously-skip-permissions`), served on its own port, driven through the Web UI:

- **Fast consecutive tool calls** (the P0 the review found): one delegation ran
  `printf E2E-A` then `printf E2E-B`. Both steps produced `agy_progress` rows and
  the final answer arrived — no "already completed" failure.
- **Resume after an unexpected CLI exit**: the child's `agy` process was killed
  mid-turn (`SIGTERM`). The parent received a failure notice, then a new message
  sent into the same child session answered `RESUMED-AFTER-KILL` (turn completed)
  instead of hitting the permanent lock reported before the fix.
- **Explicit cancel then continue**: a delegation running `sleep 120` was stopped
  with the composer's stop control. Result: `turn/end aborted (user)`, the `agy`
  process exited, the sidecar record for that child read `promptInFlight: false`,
  and a follow-up message restarted the CLI with
  `--conversation 9411aa70-…` and answered `RESUMED-AFTER-CANCEL` (`completed`).
- **Failure rendering**: the aborted/interrupted child turn rendered as
  「处理失败 / 本轮运行失败 / AGY_ERROR」 in the child transcript, and the
  progress row showed the Chinese labels (`运行中`, `展开输出`).

## Quota cache and polling

- Measured a real probe: `agy --print /usage` takes ~10.9 s; the route itself is
  3–5 ms when served from the in-memory cache (60 s TTL), and ~13 s cold.
- Switching sessions triggers no quota request at all: the dock component mounts
  once per page load, so its `useEffect` fetch and the interval survive session
  switches.
- New: a fresh reading is persisted to the `xgone_antigravity_quota` domain.
  Measured after a Host restart: the first route read answered in **14 ms** with
  `status: stale` and the previous `fetchedAt`; a standalone harness against the
  real CLI showed the restored read at **4 ms**, the background probe exiting `0`
  ~11 s later, and the next read at **0 ms** returning `ready` with the new
  `fetchedAt` and `persisted: 1`.
- Polling is now five minutes and only while the page is visible. Verified by
  overriding `document.visibilityState`: while hidden the dock issued **zero**
  `agy-quota` requests; dispatching `visibilitychange` back to `visible` issued
  two (one per live dock mount) that the Host coalesced into a single probe.

## Quota panel reset-time redesign

- The panel used one absolute format and the label "重置于" for every row, so a
  weekly reset, a 5-hour reset and the header's earliest reset all looked alike.
- Now each row reads `下次重置 <relative>（<absolute>）`: a 5-hour window shows
  `今天/明天 HH:mm`, weekly/monthly rows add the weekday, every row carries an
  explicit window chip, and rows sort 5-hour → week → month → other. The header
  names the earliest window, and the footer adds a relative "updated" time.
- Second pass (design by the agy child, not prescribed): the panel became two
  window sections (a framed short-window card with a brand dot, an open long-
  window area), rows sorted tightest-first inside each section with four
  emphasis levels (`critical`/`warn`/`normal`/`full`), relative countdown on the
  left and the exact time on the right, a fixed header (with a stale badge) and
  footer (`更新于 2分钟前 · 11:29`) around a scrolling body. Width 304 px.
- Verified by rendering the reported snapshot (Gemini week 42% / 5h 100%, Claude
  week 66% / 5h 33%, now 2026-12-01 11:31) through the client model with the
  provider switcher (default `gemini`, switchable to `claude`, persisted in
  `localStorage` under `xgone.dsh-subagent-antigravity.quota-provider`):
  - Default `gemini`: desktop pill `Agy 额度 周 42% · 5 小时 100%`, narrow pill
    `Agy·42%`; `5 小时窗口` (`Gemini Models` 100% full, muted) then `周窗口`
    (badge `偏紧`, `Gemini Models` 42% warn).
  - Switched `claude`: desktop pill `Agy 额度 5 小时 33% · 周 66%`, narrow pill
    `Agy·33%`; `5 小时窗口` (badge `偏紧`, `Claude and GPT models` 33% warn) then
    `周窗口` (`Claude and GPT models` 66% normal).
  - Single-provider fallback, invalid/throwing storage fallback, third `other`
    group preservation, and per-provider `low` alert isolation are covered in
    `test/client-quota.test.js`.
- Visual layout still needs a human check in the real Web UI (the automated
  browser connection was unavailable during this verification).

## What this record does not claim

- It does not benchmark Antigravity model quality or compare models.
- It does not cover Windows hosts; the shipped path support is documented from
  the CLI's own installer layout.